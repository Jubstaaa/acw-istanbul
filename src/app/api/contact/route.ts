import { NextResponse } from 'next/server'

import config from '@payload-config'
import { render } from '@react-email/render'
import { getPayload } from 'payload'
import { z } from 'zod'

import { ContactEmail } from '@/emails/contact-email'
import { getSiteSettings } from '@/lib/cms'
import { contactSchema } from '@/lib/contact-schema'
import { clientIp } from '@/lib/security/client-ip'
import { consume, createLimiter, tooMany } from '@/lib/security/rate-limit'
import { readJson } from '@/lib/security/read-json'
import { sameOrigin } from '@/lib/security/same-origin'
import { verifyTurnstile } from '@/lib/security/turnstile'

const MAX_BODY_BYTES = 32 * 1024

// Generous cap on challenge attempts, checked before every siteverify call
// (same budget as /api/turnstile); the send quota below applies once it passes.
const challengeAttempts = createLimiter({ duration: 60, points: 10 })
const perIp = createLimiter({ duration: 60, points: 5 })

export async function POST(request: Request) {
    if (!sameOrigin(request)) {
        return NextResponse.json(
            { error: 'forbidden', ok: false },
            { status: 403 }
        )
    }

    const attempt = await consume(
        challengeAttempts,
        clientIp(request) ?? 'unknown'
    )
    if (!attempt.ok) return tooMany(attempt.retryAfter)

    const read = await readJson(request, MAX_BODY_BYTES)
    if (!read.ok) return read.response
    const body = read.body

    const token = (body as { turnstileToken?: unknown } | null)?.turnstileToken
    if (!(await verifyTurnstile(token, clientIp(request)))) {
        return NextResponse.json(
            { error: 'forbidden', ok: false },
            { status: 403 }
        )
    }

    // The send quota is charged only for a passed challenge, so failed bot
    // attempts cannot use up a real visitor's quota on a shared IP.
    const limit = await consume(perIp, clientIp(request) ?? 'unknown')
    if (!limit.ok) return tooMany(limit.retryAfter)

    const parsed = contactSchema.safeParse(body)
    if (!parsed.success) {
        return NextResponse.json(
            {
                error: 'validation',
                fields: z.flattenError(parsed.error).fieldErrors,
                ok: false,
            },
            { status: 422 }
        )
    }

    const data = parsed.data
    // Answered exactly like a delivery so a bot cannot tell it was caught; the
    // log line is the only trace if a real visitor's browser ever fills it.
    if (data.website) {
        console.error('[contact] honeypot filled, mail not sent')
        return NextResponse.json({ delivered: true, ok: true })
    }

    try {
        const to =
            process.env.FORM_TO_EMAIL || (await getSiteSettings()).contact.email
        if (!to) {
            console.error(
                '[contact] no recipient: set FORM_TO_EMAIL or the contact email in site settings'
            )
            return NextResponse.json(
                { error: 'not_configured', ok: false },
                { status: 500 }
            )
        }

        const html = await render(
            ContactEmail({
                businessModel: data.businessModel,
                company: data.company,
                email: data.email,
                goal: data.goal,
                name: data.name,
                phone: data.phone,
                sector: data.sector,
            })
        )
        const payload = await getPayload({ config })
        await payload.sendEmail({
            html,
            replyTo: data.email,
            subject: `Yeni Ön Görüşme Talebi: ${data.name} — ${data.company}`,
            to,
        })
        return NextResponse.json({ delivered: true, ok: true })
    } catch (error) {
        console.error('[contact] send failed', error)
        return NextResponse.json(
            { error: 'send_failed', ok: false },
            { status: 502 }
        )
    }
}
