import { NextResponse } from 'next/server'

import { render } from '@react-email/render'
import { getPayload } from 'payload'

import config from '@payload-config'

import { ContactEmail } from '@/emails/contact-email'
import { contactSchema } from '@/lib/contact-schema'
import { rateLimit, tooMany } from '@/lib/rate-limit'
import { siteConfig } from '@/lib/site-config'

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

    const parsed = contactSchema.safeParse(body)
    if (!parsed.success) {
        return NextResponse.json(
            { error: 'validation', ok: false },
            { status: 422 }
        )
    }

    const data = parsed.data
    // Honeypot: silently accept bots without sending.
    if (data.website) {
        return NextResponse.json({ ok: true })
    }

    const to = process.env.FORM_TO_EMAIL || siteConfig.contact.email
    const html = await render(
        ContactEmail({
            budget: data.budget,
            email: data.email,
            message: data.message,
            name: data.name,
            phone: data.phone,
            preference: data.preference,
            service: data.service,
        })
    )

    try {
        const payload = await getPayload({ config })
        await payload.sendEmail({
            html,
            replyTo: data.email,
            subject: `Yeni talep: ${data.name} — ${data.service}`,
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
