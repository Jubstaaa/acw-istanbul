import { NextResponse } from 'next/server'

import config from '@payload-config'
import { render } from '@react-email/render'
import { getPayload } from 'payload'

import { CareerEmail } from '@/emails/career-email'
import {
    careerServerSchema,
    CV_TYPES,
    isAcceptedFile,
    MAX_FILE_BYTES,
    PORTFOLIO_TYPES,
    safeFileName,
    TURNSTILE_HEADER,
} from '@/lib/career-schema'
import { getSiteSettings } from '@/lib/cms'
import { clientIp } from '@/lib/security/client-ip'
import { consume, createLimiter, tooMany } from '@/lib/security/rate-limit'
import { readBody } from '@/lib/security/read-json'
import { sameOrigin } from '@/lib/security/same-origin'
import { verifyTurnstile } from '@/lib/security/turnstile'

// Two attachments at MAX_FILE_BYTES plus the text fields and multipart framing.
const MAX_BODY_BYTES = 2 * MAX_FILE_BYTES + 1024 * 1024

// Generous cap on challenge attempts, checked before every siteverify call
// (same budget as /api/turnstile); the send quota below applies once it passes.
const challengeAttempts = createLimiter({ duration: 60, points: 10 })
const perIp = createLimiter({ duration: 300, points: 3 })

interface Attachment {
    content: string
    encoding: string
    filename: string
}

type AttachmentResult =
    | { attachment: Attachment | null; ok: true }
    | { error: NextResponse; ok: false }

const reject = (error: string, status: number) => ({
    error: NextResponse.json({ error, ok: false }, { status }),
    ok: false as const,
})

const text = (form: FormData, key: string) => String(form.get(key) ?? '').trim()

async function readAttachment(
    entry: FormDataEntryValue | null,
    types: Record<string, string[]>,
    fallbackName: string
): Promise<AttachmentResult> {
    if (!(entry instanceof File) || entry.size === 0) {
        return { attachment: null, ok: true }
    }
    if (entry.size > MAX_FILE_BYTES) return reject('file_too_large', 413)
    if (!isAcceptedFile(entry, types)) {
        return reject('unsupported_file_type', 415)
    }
    const buffer = Buffer.from(await entry.arrayBuffer())
    return {
        attachment: {
            content: buffer.toString('base64'),
            encoding: 'base64',
            filename: safeFileName(entry.name, fallbackName),
        },
        ok: true,
    }
}

export async function POST(request: Request) {
    if (!sameOrigin(request)) {
        return NextResponse.json(
            { error: 'forbidden', ok: false },
            { status: 403 }
        )
    }

    const attempt = await consume(
        challengeAttempts,
        clientIp(request) ?? 'unknown'
    )
    if (!attempt.ok) return tooMany(attempt.retryAfter)

    // The token travels in a header so an unchallenged request is turned away
    // before its multipart body, attachments included, is buffered and parsed.
    // The send quota is charged only after the challenge passes.
    const token = request.headers.get(TURNSTILE_HEADER)
    if (!(await verifyTurnstile(token, clientIp(request)))) {
        return NextResponse.json(
            { error: 'forbidden', ok: false },
            { status: 403 }
        )
    }

    const limit = await consume(perIp, clientIp(request) ?? 'unknown')
    if (!limit.ok) return tooMany(limit.retryAfter)

    const read = await readBody(request, MAX_BODY_BYTES)
    if (!read.ok) return read.response

    let form: FormData
    try {
        form = await new Response(read.bytes, {
            headers: {
                'content-type': request.headers.get('content-type') ?? '',
            },
        }).formData()
    } catch {
        return NextResponse.json(
            { error: 'invalid_form', ok: false },
            { status: 400 }
        )
    }

    const parsed = careerServerSchema.safeParse({
        ad: text(form, 'ad'),
        email: text(form, 'email'),
        maas: text(form, 'maas'),
        not: text(form, 'not'),
        portfolioLink: text(form, 'portfolioLink'),
        pozisyon: text(form, 'pozisyon'),
        sehir: text(form, 'sehir'),
        telefon: text(form, 'telefon'),
    })

    if (!parsed.success) {
        return NextResponse.json(
            { error: 'validation', ok: false },
            { status: 422 }
        )
    }

    const cv = await readAttachment(form.get('cv'), CV_TYPES, 'cv')
    if (!cv.ok) return cv.error
    const portfolio = await readAttachment(
        form.get('portfolioFile'),
        PORTFOLIO_TYPES,
        'portfolyo'
    )
    if (!portfolio.ok) return portfolio.error

    const attachments = [cv.attachment, portfolio.attachment].filter(
        (a): a is Attachment => a !== null
    )
    const {
        ad: name,
        email,
        maas: salary,
        not: note,
        portfolioLink,
        pozisyon: position,
        sehir: city,
        telefon: phone,
    } = parsed.data

    try {
        const to =
            process.env.FORM_TO_EMAIL || (await getSiteSettings()).contact.email
        if (!to) {
            console.error(
                '[careers] no recipient: set FORM_TO_EMAIL or the contact email in site settings'
            )
            return NextResponse.json(
                { error: 'not_configured', ok: false },
                { status: 500 }
            )
        }

        const html = await render(
            CareerEmail({
                city,
                email,
                hasCv: Boolean(cv.attachment),
                hasPortfolioFile: Boolean(portfolio.attachment),
                name,
                note,
                phone,
                portfolioLink,
                position,
                salary,
            })
        )
        const payload = await getPayload({ config })
        await payload.sendEmail({
            attachments: attachments.length > 0 ? attachments : undefined,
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
