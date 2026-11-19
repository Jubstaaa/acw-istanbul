import { NextResponse } from 'next/server'

import config from '@payload-config'
import { render } from '@react-email/render'
import { getPayload } from 'payload'

import { ContactEmail } from '@/emails/contact-email'
import { getSiteSettings } from '@/lib/cms'
import { contactSchema } from '@/lib/contact-schema'
import { clientIp } from '@/lib/security/client-ip'
import { consume, createLimiter, tooMany } from '@/lib/security/rate-limit'
import { readJson } from '@/lib/security/read-json'
import { sameOrigin } from '@/lib/security/same-origin'
import { verifyTurnstile } from '@/lib/security/turnstile'

const MAX_BODY_BYTES = 32 * 1024

const perIp = createLimiter({ duration: 60, points: 5 })

export async function POST(request: Request) {
    if (!sameOrigin(request)) {
        return NextResponse.json(
            { error: 'forbidden', ok: false },
            { status: 403 }
        )
    }

    const limit = await consume(perIp, clientIp(request) ?? 'unknown')
    if (!limit.ok) return tooMany(limit.retryAfter)

    const read = await readJson(request, MAX_BODY_BYTES)
    if (!read.ok) return read.response
    const body = read.body

    const token = (body as { turnstileToken?: string })?.turnstileToken
    if (!(await verifyTurnstile(token, clientIp(request)))) {
        return NextResponse.json(
            { error: 'forbidden', ok: false },
            { status: 403 }
        )
    }

    const parsed = contactSchema.safeParse(body)
    if (!parsed.success) {
        return NextResponse.json(
            { details: parsed.error.format(), error: 'validation', ok: false },
            { status: 422 }
        )
    }

    const data = parsed.data
    if (data.website) {
        return NextResponse.json({ ok: true })
    }

    const to =
        process.env.FORM_TO_EMAIL || (await getSiteSettings()).contact.email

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

    try {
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
