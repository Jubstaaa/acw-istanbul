import { z } from 'zod'

import type { Locale } from '@/i18n/routing'

const MAX_CV_BYTES = 8 * 1024 * 1024

// Client-side schema for the careers form. `cv` is validated as a FileList via
// z.custom (no runtime FileList reference, so it's SSR-safe).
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
