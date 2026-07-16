import type { CollectionConfig } from 'payload'
import { render } from '@react-email/render'
import { ResetPasswordEmail } from '../emails/reset-password-email'

const serverURL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const Users: CollectionConfig = {
    slug: 'users',
    auth: {
        forgotPassword: {
            generateEmailSubject: () => 'ACW İstanbul — Parola Sıfırlama',
            generateEmailHTML: (args) =>
                render(ResetPasswordEmail({ url: `${serverURL}/admin/reset/${args?.token}` })),
        },
    },
    admin: { useAsTitle: 'email' },
    fields: [{ name: 'name', type: 'text' }],
}
