import type { CollectionConfig } from 'payload'

import { render } from '@react-email/render'

import { ResetPasswordEmail } from '../emails/reset-password-email'

const serverURL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const Users: CollectionConfig = {
    admin: { useAsTitle: 'email' },
    auth: {
        forgotPassword: {
            generateEmailHTML: args =>
                render(
                    ResetPasswordEmail({
                        url: `${serverURL}/admin/reset/${args?.token}`,
                    })
                ),
            generateEmailSubject: () => 'ACW İstanbul — Parola Sıfırlama',
        },
    },
    fields: [{ label: 'Ad', name: 'name', type: 'text' }],
    labels: {
        plural: 'Kullanıcılar',
        singular: 'Kullanıcı',
    },
    slug: 'users',
}
