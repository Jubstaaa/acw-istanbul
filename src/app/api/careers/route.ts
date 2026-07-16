import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { render } from '@react-email/render'
import { CareerEmail } from '@/emails/career-email'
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

    const to = process.env.FORM_TO_EMAIL || siteConfig.contact.email
    const html = await render(
        CareerEmail({ name, email, phone, position, hasCv: Boolean(attachment) })
    )

    try {
        const payload = await getPayload({ config })
        await payload.sendEmail({
            to,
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
