import config from '@payload-config'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import { render } from 'react-email'

import { CareerEmail } from '@/emails/career-email'
import { getSiteSettings } from '@/lib/cms/cms'
import {
    careerServerSchema,
    CV_TYPES,
    isAcceptedFile,
    MAX_FILE_BYTES,
    PORTFOLIO_TYPES,
    safeFileName,
    TURNSTILE_HEADER,
} from '@/lib/forms/career-schema'
import { hasMatchingSignature } from '@/lib/forms/file-signature'
import { consumeOrReject, forbidden, guardRequest } from '@/lib/security/guard'
import { createLimiter } from '@/lib/security/rate-limit'
import { readBody } from '@/lib/security/read-json'
import { verifyTurnstile } from '@/lib/security/turnstile'

const MAX_BODY_BYTES = 2 * MAX_FILE_BYTES + 1024 * 1024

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

const text = (form: FormData, key: string) => {
    const value = form.get(key)

    return typeof value === 'string' ? value.trim() : ''
}

export async function POST(request: Request) {
    const guard = await guardRequest(request, { limiters: [challengeAttempts] })
    if (!guard.ok) return guard.response

    const token = request.headers.get(TURNSTILE_HEADER)
    if (!(await verifyTurnstile(token, guard.ip))) return forbidden()

    const limited = await consumeOrReject(perIp, guard.key)
    if (limited) return limited

    const read = await readBody(request, MAX_BODY_BYTES)
    if (!read.ok) return read.response

    const form = await parseForm(read.bytes, request)
    if (!form) {
        return NextResponse.json(
            { error: 'invalid_form', ok: false },
            { status: 400 }
        )
    }

    const parsed = careerServerSchema.safeParse(readFields(form))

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

async function parseForm(bytes: Uint8Array<ArrayBuffer>, request: Request) {
    try {
        return await new Response(bytes, {
            headers: {
                'content-type': request.headers.get('content-type') ?? '',
            },
        }).formData()
    } catch {
        return null
    }
}

const FIELD_KEYS = [
    'ad',
    'email',
    'maas',
    'not',
    'portfolioLink',
    'pozisyon',
    'sehir',
    'telefon',
] as const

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
    if (!(await hasMatchingSignature(entry.name, buffer))) {
        return reject('unsupported_file_type', 415)
    }
    return {
        attachment: {
            content: buffer.toString('base64'),
            encoding: 'base64',
            filename: safeFileName(entry.name, fallbackName),
        },
        ok: true,
    }
}

function readFields(form: FormData) {
    return Object.fromEntries(FIELD_KEYS.map(key => [key, text(form, key)]))
}
