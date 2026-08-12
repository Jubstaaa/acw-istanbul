import { NextResponse } from 'next/server'

import { render } from '@react-email/render'
import { getPayload } from 'payload'

import config from '@payload-config'

import { ContactEmail } from '@/emails/contact-email'
import { getSiteSettings } from '@/lib/cms'
import { contactSchema } from '@/lib/contact-schema'
import { clientIp, rateLimit, tooMany } from '@/lib/rate-limit'
import { verifyTurnstile } from '@/lib/turnstile'

export async function POST(request: Request) {
    const limit = rateLimit(request, 'contact', 5, 60)
    if (!limit.ok) return tooMany(limit.retryAfter)

    let body: unknown
    try {
        body = await request.json()
    } catch {
        return NextResponse.json(
            { error: 'invalid_json', ok: false },
            { status: 400 }
        )
    }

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
