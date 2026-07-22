import { NextResponse } from 'next/server'

import { render } from '@react-email/render'
import { getPayload } from 'payload'

import config from '@payload-config'

import { CareerEmail } from '@/emails/career-email'
import { getSiteSettings } from '@/lib/cms'
import { clientIp, rateLimit, tooMany } from '@/lib/rate-limit'
import { verifyTurnstile } from '@/lib/turnstile'

const MAX_CV_BYTES = 8 * 1024 * 1024

export async function POST(request: Request) {
    const limit = rateLimit(request, 'careers', 3, 300)
    if (!limit.ok) return tooMany(limit.retryAfter)

    let form: FormData
    try {
        form = await request.formData()
    } catch {
        return NextResponse.json(
            { error: 'invalid_form', ok: false },
            { status: 400 }
        )
    }

    const token = String(form.get('turnstileToken') ?? '')
    if (!(await verifyTurnstile(token, clientIp(request)))) {
        return NextResponse.json(
            { error: 'forbidden', ok: false },
            { status: 403 }
        )
    }

    const name = String(form.get('ad') ?? '').trim()
    const email = String(form.get('email') ?? '').trim()
    const phone = String(form.get('telefon') ?? '').trim()
    const position = String(form.get('pozisyon') ?? '').trim()
    const cv = form.get('cv')

    if (!name || !email || !phone || !position) {
        return NextResponse.json(
            { error: 'validation', ok: false },
            { status: 422 }
        )
    }

    let attachment: {
        content: string
        encoding: string
        filename: string
    } | null = null
    if (cv && cv instanceof File && cv.size > 0) {
        if (cv.size > MAX_CV_BYTES) {
            return NextResponse.json(
                { error: 'file_too_large', ok: false },
                { status: 413 }
            )
        }
        const buffer = Buffer.from(await cv.arrayBuffer())
        attachment = {
            content: buffer.toString('base64'),
            encoding: 'base64',
            filename: cv.name,
        }
    }

    const to =
        process.env.FORM_TO_EMAIL || (await getSiteSettings()).contact.email
    const html = await render(
        CareerEmail({
            email,
            hasCv: Boolean(attachment),
            name,
            phone,
            position,
        })
    )

    try {
        const payload = await getPayload({ config })
        await payload.sendEmail({
            attachments: attachment ? [attachment] : undefined,
            html,
            replyTo: email,
            subject: `ACW İSTANBUL web sitesi - Başvuru Formu: ${name} (${position})`,
            to,
        })
        return NextResponse.json({ delivered: true, ok: true })
    } catch (error) {
        console.error('[careers] send failed', error)
        return NextResponse.json(
            { error: 'send_failed', ok: false },
            { status: 502 }
        )
    }
}
