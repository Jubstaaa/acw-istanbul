import { z } from 'zod'

export const contactSchema = z.object({
    name: z.string().min(2).max(120),
    email: z.string().email(),
    phone: z.string().min(7).max(30),
    service: z.string().min(1).max(120),
    budget: z.string().max(60),
    preference: z.enum(['phone', 'email']).optional(),
    message: z.string().min(10).max(4000),
    // honeypot — must stay empty
    website: z.string().max(0),
})

export type ContactInput = z.infer<typeof contactSchema>
