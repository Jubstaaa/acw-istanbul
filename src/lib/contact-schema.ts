import { z } from 'zod'

export const contactSchema = z.object({
    budget: z.string().max(60).optional(),
    businessModel: z.enum(['B2B', 'B2C', 'Her İkisi'], {
        message: 'Lütfen bir iş modeli seçiniz.',
    }),
    company: z.string().min(2, 'Firma adı gereklidir.').max(120),
    email: z.string().email('Geçerli bir e-posta adresi giriniz.'),
    goal: z.string().min(1, 'Lütfen öncelikli hedefinizi seçiniz.'),
    message: z.string().max(4000).optional(),
    name: z.string().min(2, 'Ad soyad en az 2 karakter olmalıdır.').max(120),
    phone: z.string().min(7, 'Geçerli bir telefon numarası giriniz.').max(30),
    preference: z.enum(['phone', 'email']).optional(),
    sector: z.string().min(2, 'Sektör bilgisi gereklidir.').max(120),
    service: z.string().max(120).optional(),
    // Honeypot: any value is accepted here so the route can answer a bot
    // with a plain success instead of a validation error that names the trap.
    website: z.string().max(200),
})

export type ContactInput = z.infer<typeof contactSchema>
