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
                {
                    admin: {
                        description:
                            'Yol tarifi / harita bağlantısı (ör. Google Maps linki)',
                    },
                    label: 'Harita Bağlantısı',
                    name: 'mapUrl',
                    type: 'text',
                },
                { label: 'Harita Enlem', name: 'mapLat', type: 'number' },
                { label: 'Harita Boylam', name: 'mapLng', type: 'number' },
            ],
            label: 'İletişim',
            name: 'contact',
            type: 'group',
        },
        {
            admin: {
                description:
                    'Panelden ekle/çıkar/sırala. Her hesap için ikon görselini de yükle.',
            },
            fields: [
                {
                    admin: { description: 'ör. Instagram, Facebook' },
                    label: 'Ad',
                    name: 'label',
                    required: true,
                    type: 'text',
                },
                {
                    label: 'Bağlantı (URL)',
                    name: 'url',
                    required: true,
                    type: 'text',
                },
                {
                    label: 'İkon',
                    name: 'icon',
                    relationTo: 'media',
                    required: true,
                    type: 'upload',
                },
            ],
            label: 'Sosyal Medya',
            labels: { plural: 'Sosyal Medya Hesapları', singular: 'Hesap' },
            name: 'socials',
            type: 'array',
        },
    ],
    hooks: { afterChange: [afterChange] },
    label: 'Site Ayarları',
    slug: 'site-settings',
}
