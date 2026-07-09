import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { siteConfig } from '@/lib/site-config'
import { rateLimit, tooMany } from '@/lib/rate-limit'

const MAX_CV_BYTES = 8 * 1024 * 1024

export async function POST(request: Request) {
    const limit = rateLimit(request, 'careers', 3, 300)
    if (!limit.ok) return tooMany(limit.retryAfter)

    let form: FormData
    try {
        form = await request.formData()
    } catch {
        return NextResponse.json({ ok: false, error: 'invalid_form' }, { status: 400 })
    }

    const name = String(form.get('ad') ?? '').trim()
    const email = String(form.get('email') ?? '').trim()
    const phone = String(form.get('telefon') ?? '').trim()
    const position = String(form.get('pozisyon') ?? '').trim()
    const cv = form.get('cv')

    if (!name || !email || !phone || !position) {
        return NextResponse.json({ ok: false, error: 'validation' }, { status: 422 })
    }

    let attachment: { filename: string; content: string } | null = null
    if (cv && cv instanceof File && cv.size > 0) {
        if (cv.size > MAX_CV_BYTES) {
            return NextResponse.json({ ok: false, error: 'file_too_large' }, { status: 413 })
        }
        const buffer = Buffer.from(await cv.arrayBuffer())
        attachment = { filename: cv.name, content: buffer.toString('base64') }
    }

    const html = `
        <h2>Yeni İş Başvurusu</h2>
        <p><b>Ad Soyad:</b> ${escapeHtml(name)}<br>
        <b>E-posta:</b> ${escapeHtml(email)}<br>
        <b>Telefon:</b> ${escapeHtml(phone)}<br>
        <b>Pozisyon:</b> ${escapeHtml(position)}</p>
    `

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
        console.info('[careers] (no RESEND_API_KEY) application:', { name, email, position, cv: attachment?.filename })
        return NextResponse.json({ ok: true, delivered: false })
    }

    try {
        const resend = new Resend(apiKey)
        await resend.emails.send({
            from: `ACW İstanbul <${siteConfig.contact.email}>`,
            to: siteConfig.contact.email,
            replyTo: email,
            subject: `ACW İSTANBUL web sitesi - Başvuru Formu: ${name} (${position})`,
            html,
            attachments: attachment ? [attachment] : undefined,
        })
        return NextResponse.json({ ok: true, delivered: true })
    } catch (error) {
        console.error('[careers] send failed', error)
        return NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 })
    }
}

function escapeHtml(s: string) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
