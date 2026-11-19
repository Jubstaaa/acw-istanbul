import { type NextRequest, NextResponse } from 'next/server'

import { z } from 'zod'

import { acceptedCategories, CONSENT_COOKIE } from '@/lib/consent'
import { sendMetaEvent } from '@/lib/meta-conversions-api'
import { clientIp } from '@/lib/security/client-ip'
import { consume, createLimiter, tooMany } from '@/lib/security/rate-limit'
import { readJson } from '@/lib/security/read-json'
import { sameOrigin } from '@/lib/security/same-origin'
import { META_EVENTS } from '@/lib/tracking.types'

const SITE_ROOT = 'https://www.acwistanbul.com/'
const ALLOWED_HOSTNAMES = new Set(['acwistanbul.com', 'www.acwistanbul.com'])
const MAX_BODY_BYTES = 2048

const perIp = createLimiter({ duration: 60, points: 20 })
// Meta dedupes on event_id too, but only after the Graph call has been spent.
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

export async function POST(request: NextRequest) {
    if (!sameOrigin(request)) {
        return NextResponse.json(
            { error: 'forbidden', ok: false },
            { status: 403 }
        )
    }

    // The pixel only runs after marketing consent, but the endpoint is public:
    // check the visitor's stored choice before forwarding IP, UA and _fbp.
    const consent = acceptedCategories(
        request.cookies.get(CONSENT_COOKIE)?.value
    )
    if (!consent.includes('marketing')) {
        return NextResponse.json(
            { error: 'consent_required', ok: false },
            { status: 403 }
        )
    }

    const ip = clientIp(request)
    const limit = await consume(perIp, ip ?? 'unknown')
    if (!limit.ok) return tooMany(limit.retryAfter)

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
