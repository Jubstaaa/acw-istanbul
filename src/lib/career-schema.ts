import { z } from 'zod'

import type { Locale } from '@/i18n/routing'

export const MAX_FILE_BYTES = 8 * 1024 * 1024

export const TURNSTILE_HEADER = 'x-turnstile-token'

// The client schema above runs in the browser, so the route re-checks the same
// fields on its own — locale-free, since nobody reads these messages.
export const careerServerSchema = z.object({
    ad: z.string().min(2).max(120),
    email: z.string().email(),
    maas: z.string().max(60),
    not: z.string().max(2000),
    portfolioLink: z.union([z.literal(''), z.string().url().max(300)]),
    pozisyon: z.string().min(1).max(120),
    sehir: z.string().max(60),
    telefon: z.string().min(7).max(30),
})

type FileTypes = Record<string, string[]>

// Mirrors the form's accept="" list. That attribute is a file-picker hint, not
// a control: without this check any file type could be relayed into the hiring
// inbox as an attachment.
export const CV_TYPES: FileTypes = {
    '.doc': ['application/msword'],
    '.docx': [
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ],
    '.odt': ['application/vnd.oasis.opendocument.text'],
    '.pdf': ['application/pdf'],
}

export const PORTFOLIO_TYPES: FileTypes = {
    '.pdf': ['application/pdf'],
    '.zip': [
        'application/zip',
        'application/x-zip-compressed',
        'application/octet-stream',
    ],
}

export function acceptList(types: FileTypes) {
    return Object.keys(types).join(',')
}

export function isAcceptedFile(file: File, types: FileTypes) {
    const extension = Object.keys(types).find(candidate =>
        file.name.toLowerCase().endsWith(candidate)
    )
    if (!extension) return false

    // Some clients send an empty type; a mismatched one is a forgery.
    return !file.type || types[extension].includes(file.type)
}

const MAX_FILE_NAME = 120

export function safeFileName(name: string, fallback: string) {
    const base = name.split(/[/\\]/).pop() ?? ''
    const cleaned = [...base]
        .filter(
            char =>
                char >= ' ' && char !== '\u007f' && !'<>:"|?*'.includes(char)
        )
        .join('')
        .trim()

    if (cleaned.length <= MAX_FILE_NAME) return cleaned || fallback

    // Truncate the stem, not the extension the mail client opens the file by.
    const dot = cleaned.lastIndexOf('.')
    const extension =
        dot > 0 && cleaned.length - dot <= 10 ? cleaned.slice(dot) : ''
    return cleaned.slice(0, MAX_FILE_NAME - extension.length) + extension
}

export function makeCareerSchema(locale: Locale) {
    z.config(locale === 'en' ? z.locales.en() : z.locales.tr())

    const t = {
        cvRequired:
            locale === 'en'
                ? 'Please attach your CV.'
                : 'Lütfen CV dosyanızı ekleyin.',
        fileTooLarge:
            locale === 'en'
                ? 'File is too large (max 8MB).'
                : 'Dosya çok büyük (en fazla 8MB).',
    }

    const optionalFile = z
        .custom<FileList>()
        .optional()
        .refine(f => !f?.[0] || f[0].size <= MAX_FILE_BYTES, t.fileTooLarge)

    return z.object({
        ad: z.string().min(2),
        cv: z
            .custom<FileList>()
            .refine(f => f && f.length > 0, t.cvRequired)
            .refine(
                f => !f?.[0] || f[0].size <= MAX_FILE_BYTES,
                t.fileTooLarge
            ),
        email: z.string().email(),
        maas: z.string().max(60).optional(),
        not: z.string().max(2000).optional(),
        portfolioFile: optionalFile,
        portfolioLink: z
            .union([z.literal(''), z.string().url().max(300)])
            .optional(),
        pozisyon: z.string().min(1),
        sehir: z.string().max(60).optional(),
        telefon: z.string().min(7).max(30),
    })
}

export type CareerInput = z.infer<ReturnType<typeof makeCareerSchema>>
