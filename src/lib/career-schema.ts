import { z } from 'zod'

import type { Locale } from '@/i18n/routing'

export const MAX_CV_BYTES = 8 * 1024 * 1024

// The client schema above runs in the browser, so the route re-checks the same
// fields on its own — locale-free, since nobody reads these messages.
export const careerServerSchema = z.object({
    ad: z.string().min(2).max(120),
    email: z.string().email(),
    pozisyon: z.string().min(1).max(120),
    telefon: z.string().min(7).max(30),
})

// Mirrors the form's accept="" list. That attribute is a file-picker hint, not
// a control: without this check any file type could be relayed into the hiring
// inbox as an attachment.
const CV_TYPES: Record<string, string[]> = {
    '.doc': ['application/msword'],
    '.docx': [
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ],
    '.odt': ['application/vnd.oasis.opendocument.text'],
    '.pdf': ['application/pdf'],
}

export function isAcceptedCv(file: File) {
    const extension = Object.keys(CV_TYPES).find(candidate =>
        file.name.toLowerCase().endsWith(candidate)
    )
    if (!extension) return false

    // Some clients send an empty type; a mismatched one is a forgery.
    return !file.type || CV_TYPES[extension].includes(file.type)
}

export function safeCvFileName(name: string) {
    const base = name.split(/[/\\]/).pop() ?? ''
    const cleaned = [...base]
        .filter(
            char =>
                char >= ' ' && char !== '\u007f' && !'<>:"|?*'.includes(char)
        )
        .join('')
        .trim()

    return cleaned.slice(0, 120) || 'cv'
}

export function makeCareerSchema(locale: Locale) {
    z.config(locale === 'en' ? z.locales.en() : z.locales.tr())

    const t = {
        cvRequired:
            locale === 'en'
                ? 'Please attach your CV.'
                : 'Lütfen CV dosyanızı ekleyin.',
        cvTooLarge:
            locale === 'en'
                ? 'File is too large (max 8MB).'
                : 'Dosya çok büyük (en fazla 8MB).',
    }

    return z.object({
        ad: z.string().min(2),
        cv: z
            .custom<FileList>()
            .refine(f => f && f.length > 0, t.cvRequired)
            .refine(f => !f?.[0] || f[0].size <= MAX_CV_BYTES, t.cvTooLarge),
        email: z.string().email(),
        pozisyon: z.string().min(1),
        telefon: z.string().min(7).max(30),
    })
}

export type CareerInput = z.infer<ReturnType<typeof makeCareerSchema>>
