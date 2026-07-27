import { NextResponse } from 'next/server'

import { render } from '@react-email/render'
import { getPayload } from 'payload'

import config from '@payload-config'

import { CareerEmail } from '@/emails/career-email'
import {
    careerServerSchema,
    isAcceptedCv,
    MAX_CV_BYTES,
    safeCvFileName,
} from '@/lib/career-schema'
import { getSiteSettings } from '@/lib/cms'
import { clientIp, rateLimit, tooMany } from '@/lib/rate-limit'
import { verifyTurnstile } from '@/lib/turnstile'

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

    const parsed = careerServerSchema.safeParse({
        ad: String(form.get('ad') ?? '').trim(),
        email: String(form.get('email') ?? '').trim(),
        pozisyon: String(form.get('pozisyon') ?? '').trim(),
        telefon: String(form.get('telefon') ?? '').trim(),
    })

    if (!parsed.success) {
        return NextResponse.json(
            { error: 'validation', ok: false },
            { status: 422 }
        )
    }

    const { ad: name, email, pozisyon: position, telefon: phone } = parsed.data
    const cv = form.get('cv')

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
        if (!isAcceptedCv(cv)) {
            return NextResponse.json(
                { error: 'unsupported_file_type', ok: false },
                { status: 415 }
            )
        }
        const buffer = Buffer.from(await cv.arrayBuffer())
        attachment = {
            content: buffer.toString('base64'),
            encoding: 'base64',
            filename: safeCvFileName(cv.name),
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
