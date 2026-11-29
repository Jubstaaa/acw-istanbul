import { type NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

import { acceptedCategories, CONSENT_COOKIE } from '@/lib/consent'
import { sendMetaEvent } from '@/lib/meta-conversions-api'
import { guardRequest } from '@/lib/security/guard'
import { consume, createLimiter } from '@/lib/security/rate-limit'
import { readJson } from '@/lib/security/read-json'
import { META_EVENTS } from '@/lib/tracking.types'

const SITE_ROOT = 'https://www.acwistanbul.com/'
const ALLOWED_HOSTNAMES = new Set(['acwistanbul.com', 'www.acwistanbul.com'])
const MAX_BODY_BYTES = 2048

const perIp = createLimiter({ duration: 60, points: 20 })

const seenEventIds = createLimiter({ duration: 60 * 60, points: 1 })

const eventSchema = z.object({
    eventId: z
        .string()
        .min(8)
        .max(200)
        .regex(/^[a-zA-Z0-9._:-]+$/),
    eventName: z.enum(META_EVENTS),
    eventSourceUrl: z.string().max(2048).optional(),
})

export async function POST(request: NextRequest) {
    const guard = await guardRequest(request, {
        limiters: [perIp],
        precheck: () =>
            acceptedCategories(
                request.cookies.get(CONSENT_COOKIE)?.value
            ).includes('marketing')
                ? null
                : NextResponse.json(
                      { error: 'consent_required', ok: false },
                      { status: 403 }
                  ),
    })
    if (!guard.ok) return guard.response
    const { ip } = guard

    const read = await readJson(request, MAX_BODY_BYTES)
    if (!read.ok) return read.response

    const parsed = eventSchema.safeParse(read.body)
    if (!parsed.success) {
        return NextResponse.json(
            { error: 'invalid_event', ok: false },
            { status: 400 }
        )
    }
    const event = parsed.data

    if (!(await consume(seenEventIds, event.eventId)).ok) {
        return NextResponse.json({ ok: true })
    }

    const fbp = request.cookies.get('_fbp')?.value
    const fbc = request.cookies.get('_fbc')?.value
    const userAgent = request.headers.get('user-agent')

    const sent = await sendMetaEvent({
        eventId: event.eventId,
        eventName: event.eventName,
        eventSourceUrl: safeEventUrl(event.eventSourceUrl),
        userData: {
            ...(fbp ? { fbp } : {}),
            ...(fbc ? { fbc } : {}),
            ...(ip ? { client_ip_address: ip } : {}),
            ...(userAgent ? { client_user_agent: userAgent } : {}),
        },
    })

    if (!sent) {
        await seenEventIds.delete(event.eventId)
        return NextResponse.json(
            { error: 'meta_capi_failed', ok: false },
            { status: 502 }
        )
    }

    return NextResponse.json({ ok: true })
}

function safeEventUrl(value: string | undefined): string {
    if (!value) return SITE_ROOT
    try {
        const url = new URL(value)
        return url.protocol === 'https:' && ALLOWED_HOSTNAMES.has(url.hostname)
            ? url.toString()
            : SITE_ROOT
    } catch {
        return SITE_ROOT
    }
}
