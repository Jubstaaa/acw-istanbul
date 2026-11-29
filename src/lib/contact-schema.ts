import { z } from 'zod'

export const GOALS = [
    { id: 'sales', value: 'Satışlarımı artırmak' },
    { id: 'leads', value: 'Yeni müşteriler / lead elde etmek' },
    { id: 'awareness', value: 'Marka bilinirliğini artırmak' },
    { id: 'social', value: 'Sosyal medyayı büyütmek' },
    {
        id: 'web',
        value: 'Web sitesi / e-ticaret performansını geliştirmek',
    },
    { id: 'reposition', value: 'Markamı yeniden konumlandırmak' },
    { id: 'other', value: 'Diğer' },
] as const

export const contactSchema = z.object({
    budget: z.string().max(60).optional(),
    businessModel: z.enum(['B2B', 'B2C', 'Her İkisi'], {
        error: 'Lütfen bir iş modeli seçiniz.',
    }),
    company: z.string().min(2, 'Firma adı gereklidir.').max(120),
    email: z.email('Geçerli bir e-posta adresi giriniz.'),
    goal: z.string().min(1, 'Lütfen öncelikli hedefinizi seçiniz.'),
    message: z.string().max(4000).optional(),
    name: z.string().min(2, 'Ad soyad en az 2 karakter olmalıdır.').max(120),
    phone: z.string().min(7, 'Geçerli bir telefon numarası giriniz.').max(30),
    preference: z.enum(['phone', 'email']).optional(),
    sector: z.string().min(2, 'Sektör bilgisi gereklidir.').max(120),
    service: z.string().max(120).optional(),

    website: z.string().max(200),
})

export type ContactInput = z.infer<typeof contactSchema>
