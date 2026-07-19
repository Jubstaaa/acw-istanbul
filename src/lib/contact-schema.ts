import { z } from 'zod'

export const contactSchema = z.object({
    budget: z.string().max(60),
    email: z.string().email(),
    message: z.string().min(10).max(4000),
    name: z.string().min(2).max(120),
    phone: z.string().min(7).max(30),
    preference: z.enum(['phone', 'email']).optional(),
    service: z.string().min(1).max(120),
    // honeypot — must stay empty
    website: z.string().max(0),
})

export type ContactInput = z.infer<typeof contactSchema>
