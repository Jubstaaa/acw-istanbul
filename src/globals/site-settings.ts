import { revalidatePath } from 'next/cache'

import type { GlobalAfterChangeHook, GlobalConfig } from 'payload'

const afterChange: GlobalAfterChangeHook = ({ doc }) => {
    if (!process.env.DISABLE_REVALIDATE) {
        try {
            // Footer + floating actions layout'ta; layout revalidate'i tüm
            // sayfaları tazeler.
            revalidatePath('/[locale]', 'layout')
        } catch {}
    }
    return doc
}

export const SiteSettings: GlobalConfig = {
    access: { read: () => true },
    admin: { group: 'Ayarlar' },
    fields: [
        {
            fields: [
                {
                    label: 'Adres',
                    name: 'address',
                    required: true,
                    type: 'textarea',
                },
                {
                    label: 'E-posta',
                    name: 'email',
                    required: true,
                    type: 'text',
                },
                {
                    fields: [
                        {
                            label: 'Numara',
                            name: 'number',
                            required: true,
                            type: 'text',
                        },
                    ],
                    label: 'Telefonlar',
                    labels: { plural: 'Telefonlar', singular: 'Telefon' },
                    minRows: 1,
                    name: 'phones',
                    required: true,
                    type: 'array',
                },
                {
                    admin: {
                        description:
                            'WhatsApp numarası (ör. +90 532 645 33 80). Boşluk/işaret önemsiz.',
                    },
                    label: 'WhatsApp Numarası',
                    name: 'whatsapp',
                    type: 'text',
                },
                {
                    admin: {
                        description: 'Google Haritalar embed (iframe src)',
                    },
                    label: 'Harita Embed URL',
                    name: 'mapEmbedUrl',
                    type: 'textarea',
                },
                { label: 'Harita Enlem', name: 'mapLat', type: 'number' },
                { label: 'Harita Boylam', name: 'mapLng', type: 'number' },
            ],
            label: 'İletişim',
            name: 'contact',
            type: 'group',
        },
        {
            fields: [
                { label: 'Instagram', name: 'instagram', type: 'text' },
                { label: 'Facebook', name: 'facebook', type: 'text' },
                { label: 'Twitter / X', name: 'twitter', type: 'text' },
                { label: 'LinkedIn', name: 'linkedin', type: 'text' },
                { label: 'YouTube', name: 'youtube', type: 'text' },
                { label: 'Behance', name: 'behance', type: 'text' },
                { label: 'Pinterest', name: 'pinterest', type: 'text' },
                { label: 'Vimeo', name: 'vimeo', type: 'text' },
            ],
            label: 'Sosyal Medya',
            name: 'socials',
            type: 'group',
        },
    ],
    hooks: { afterChange: [afterChange] },
    label: 'Site Ayarları',
    slug: 'site-settings',
}
