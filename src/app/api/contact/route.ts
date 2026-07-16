import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { contactSchema } from '@/lib/contact-schema'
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

    const html = `
        <h2>Yeni İletişim Talebi</h2>
        <table style="border-collapse:collapse">
            <tr><td style="padding:4px 12px;font-weight:bold">Ad Soyad</td><td style="padding:4px 12px">${escapeHtml(data.name)}</td></tr>
            <tr><td style="padding:4px 12px;font-weight:bold">E-posta</td><td style="padding:4px 12px">${escapeHtml(data.email)}</td></tr>
            <tr><td style="padding:4px 12px;font-weight:bold">Telefon</td><td style="padding:4px 12px">${escapeHtml(data.phone)}</td></tr>
            <tr><td style="padding:4px 12px;font-weight:bold">Hizmet</td><td style="padding:4px 12px">${escapeHtml(data.service)}</td></tr>
            <tr><td style="padding:4px 12px;font-weight:bold">Bütçe</td><td style="padding:4px 12px">${escapeHtml(data.budget)}</td></tr>
        </table>
        <p style="white-space:pre-line;margin-top:12px">${escapeHtml(data.message)}</p>
    `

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

function escapeHtml(s: string) {
    return s
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
}
