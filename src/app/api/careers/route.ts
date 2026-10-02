import { NextResponse } from 'next/server'

import { render } from '@react-email/render'
import { getPayload } from 'payload'

import config from '@payload-config'

import { CareerEmail } from '@/emails/career-email'
import { getSiteSettings } from '@/lib/cms'
import { clientIp, rateLimit, tooMany } from '@/lib/rate-limit'
import { verifyTurnstile } from '@/lib/turnstile'

const MAX_FILE_BYTES = 8 * 1024 * 1024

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
    const city = String(form.get('sehir') ?? '').trim()
    const salary = String(form.get('maas') ?? '').trim()
    const note = String(form.get('not') ?? '').trim()
    const portfolioLink = String(form.get('portfolioLink') ?? '').trim()

    const cv = form.get('cv')
    const portfolioFile = form.get('portfolioFile')

    if (!name || !email || !phone || !position) {
        return NextResponse.json(
            { error: 'validation', ok: false },
            { status: 422 }
        )
    }

    const attachments: Array<{
        content: string
        encoding: string
        filename: string
    }> = []

    // CV İşleme
    if (cv && cv instanceof File && cv.size > 0) {
        if (cv.size > MAX_FILE_BYTES) {
            return NextResponse.json(
                { error: 'file_too_large', ok: false },
                { status: 413 }
            )
        }
        const buffer = Buffer.from(await cv.arrayBuffer())
        attachments.push({
            content: buffer.toString('base64'),
            encoding: 'base64',
            filename: `CV_${cv.name}`,
        })
    }

    // Portfolyo Dosyası İşleme
    if (
        portfolioFile &&
        portfolioFile instanceof File &&
        portfolioFile.size > 0
    ) {
        if (portfolioFile.size > MAX_FILE_BYTES) {
            return NextResponse.json(
                { error: 'file_too_large', ok: false },
                { status: 413 }
            )
        }
        const buffer = Buffer.from(await portfolioFile.arrayBuffer())
        attachments.push({
            content: buffer.toString('base64'),
            encoding: 'base64',
            filename: `Portfolio_${portfolioFile.name}`,
        })
    }

    const to =
        process.env.FORM_TO_EMAIL || (await getSiteSettings()).contact.email
    const html = await render(
        CareerEmail({
            email,
            hasCv: attachments.length > 0,
            name,
            phone,
            position,
        })
    )

    try {
        const payload = await getPayload({ config })
        await payload.sendEmail({
            attachments: attachments.length > 0 ? attachments : undefined,
            html,
            replyTo: email,
            subject: `ACW İSTANBUL Başvuru: ${name} (${position}) - İl: ${city || 'Belirtilmedi'}${salary ? ` - Maaş: ${salary}` : ''}${note ? ` - Not: ${note}` : ''} ${portfolioLink ? `- Link: ${portfolioLink}` : ''}`,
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
