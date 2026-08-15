import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

import { sendMetaEvent } from '@/lib/meta-conversions-api'

const ALLOWED_EVENTS = new Set(['PageView', 'Contact', 'Lead'])

const ALLOWED_HOSTNAMES = new Set([
    'acwistanbul.com',
    'www.acwistanbul.com',
])

function getClientIp(request: Request) {
    const forwarded = request.headers.get('x-forwarded-for')

    if (forwarded) {
        return forwarded.split(',')[0].trim()
    }

    return request.headers.get('x-real-ip') ?? undefined
}

function isValidEventId(value: unknown): value is string {
    return (
        typeof value === 'string' &&
        value.length >= 8 &&
        value.length <= 200 &&
        /^[a-zA-Z0-9._:-]+$/.test(value)
    )
}

function getSafeEventUrl(value: unknown, request: Request) {
    const fallback =
        request.headers.get('referer') ??
        'https://www.acwistanbul.com/'

    if (typeof value !== 'string') {
        return fallback
    }

    try {
        const url = new URL(value)

        if (url.protocol !== 'https:') {
            return fallback
        }

        if (!ALLOWED_HOSTNAMES.has(url.hostname)) {
            return fallback
        }

        return url.toString()
    } catch {
        return fallback
    }
}

export async function POST(request: Request) {
    let body: unknown

    try {
        body = await request.json()
    } catch {
        return NextResponse.json(
            {
                error: 'invalid_json',
                ok: false,
            },
            { status: 400 }
        )
    }

    const data = body as {
        eventId?: unknown
        eventName?: unknown
        eventSourceUrl?: unknown
    }

    if (
        typeof data.eventName !== 'string' ||
        !ALLOWED_EVENTS.has(data.eventName) ||
        !isValidEventId(data.eventId)
    ) {
        return NextResponse.json(
            {
                error: 'invalid_event',
                ok: false,
            },
            { status: 400 }
        )
    }

    const cookieStore = await cookies()

    const fbp = cookieStore.get('_fbp')?.value
    const fbc = cookieStore.get('_fbc')?.value
    const clientIp = getClientIp(request)
    const userAgent = request.headers.get('user-agent')

    const sent = await sendMetaEvent({
        eventId: data.eventId,
        eventName: data.eventName,
        eventSourceUrl: getSafeEventUrl(
            data.eventSourceUrl,
            request
        ),
        userData: {
            ...(fbp ? { fbp } : {}),
            ...(fbc ? { fbc } : {}),
            ...(clientIp
                ? { client_ip_address: clientIp }
                : {}),
            ...(userAgent
                ? { client_user_agent: userAgent }
                : {}),
        },
    })

    if (!sent) {
        return NextResponse.json(
            {
                error: 'meta_capi_failed',
                ok: false,
            },
            { status: 502 }
        )
    }

    return NextResponse.json({
        ok: true,
    })
}