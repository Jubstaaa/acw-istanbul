import { z } from 'zod'

import type { Locale } from '@/i18n/routing'

const MAX_FILE_BYTES = 8 * 1024 * 1024

export function makeCareerSchema(locale: Locale) {
    const isEn = locale === 'en'

    const t = {
        cvRequired: isEn
            ? 'Please attach your CV (required).'
            : 'Lütfen CV dosyanızı ekleyin (zorunludur).',
        cvTooLarge: isEn
            ? 'File is too large (max 8MB).'
            : 'Dosya çok büyük (en fazla 8MB).',
        emailInvalid: isEn
            ? 'Please enter a valid email address.'
            : 'Lütfen geçerli bir e-posta adresi girin.',
        fileTooLarge: isEn
            ? 'Portfolio file is too large (max 8MB).'
            : 'Portfolyo dosyası çok büyük (en fazla 8MB).',
        nameRequired: isEn
            ? 'Please enter your full name.'
            : 'Lütfen adınızı ve soyadınızı girin.',
        phoneRequired: isEn
            ? 'Please enter your phone number.'
            : 'Lütfen telefon numaranızı girin.',
        positionRequired: isEn
            ? 'Please select a position.'
            : 'Lütfen bir pozisyon seçin.',
    }

    return z.object({
        ad: z.string().min(2, t.nameRequired),
        // Kesinlikle Zorunlu CV Alanı
        cv: z
            .custom<FileList>()
            .refine(f => f && f.length > 0, t.cvRequired)
            .refine(f => !f?.[0] || f[0].size <= MAX_FILE_BYTES, t.cvTooLarge),
        email: z.string().email(t.emailInvalid),
        maas: z.string().optional(),

        not: z.string().optional(),
        portfolioFile: z
            .custom<FileList>()
            .optional()
            .refine(
                f => !f?.[0] || f[0].size <= MAX_FILE_BYTES,
                t.fileTooLarge
            ),
        portfolioLink: z.string().optional(),
        pozisyon: z.string().min(1, t.positionRequired),

        sehir: z.string().optional(),

        telefon: z.string().min(7, t.phoneRequired).max(30),
    })
}

export type CareerInput = z.infer<ReturnType<typeof makeCareerSchema>>
