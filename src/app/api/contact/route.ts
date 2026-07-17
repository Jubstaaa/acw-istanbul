import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { render } from '@react-email/render'
import { contactSchema } from '@/lib/contact-schema'
import { ContactEmail } from '@/emails/contact-email'
import { siteConfig } from '@/lib/site-config'
import { rateLimit, tooMany } from '@/lib/rate-limit'

export async function POST(request: Request) {
    const limit = rateLimit(request, 'contact', 5, 60)
    if (!limit.ok) return tooMany(limit.retryAfter)

    let body: unknown
    try {
        body = await request.json()
    } catch {
        return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 })
    }

    const parsed = contactSchema.safeParse(body)
    if (!parsed.success) {
        return NextResponse.json({ ok: false, error: 'validation' }, { status: 422 })
    }

    const data = parsed.data
    // Honeypot: silently accept bots without sending.
    if (data.website) {
        return NextResponse.json({ ok: true })
    }

    const to = process.env.FORM_TO_EMAIL || siteConfig.contact.email
    const html = await render(
        ContactEmail({
            name: data.name,
            email: data.email,
            phone: data.phone,
            service: data.service,
            budget: data.budget,
            preference: data.preference,
            message: data.message,
        })
    )

    try {
        const payload = await getPayload({ config })
        await payload.sendEmail({
            to,
            replyTo: data.email,
            subject: `Yeni talep: ${data.name} — ${data.service}`,
            html,
        })
        return NextResponse.json({ ok: true, delivered: true })
    } catch (error) {
        console.error('[contact] send failed', error)
        return NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 })
    }
}
