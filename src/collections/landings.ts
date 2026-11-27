import type {
    CollectionAfterChangeHook,
    CollectionAfterDeleteHook,
    CollectionConfig,
} from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Landing } from '@/payload-types'

import { LANDINGS_TAG } from '@/lib/cms-cache'

function revalidate() {
    if (process.env.DISABLE_REVALIDATE) return
    try {
        revalidateTag(LANDINGS_TAG, 'max')
        revalidatePath('/[locale]/[service]', 'page')
    } catch {}
}

const afterChange: CollectionAfterChangeHook<Landing> = ({ doc }) => {
    revalidate()
    return doc
}

const afterDelete: CollectionAfterDeleteHook<Landing> = ({ doc }) => {
    revalidate()
    return doc
}

export const Landings: CollectionConfig = {
    access: { read: () => true },
    admin: {
        defaultColumns: ['heroTitle', 'slug', 'order'],
        description:
            'Reklam / kampanya landing sayfaları. Menüde görünmez; sadece verilen adresten (URL) açılır.',
        useAsTitle: 'heroTitle',
    },
    fields: [
        {
            admin: {
                description:
                    'Sayfa adresi — site kökünden açılır (ör. seo → acwistanbul.com/seo). Reklamdaki link ile birebir aynı olmalı.',
                position: 'sidebar',
            },
            index: true,
            label: 'URL (Slug)',
            name: 'slug',
            required: true,
            type: 'text',
            unique: true,
        },
        {
            admin: {
                description: 'Sayfanın üst başlığı (hero)',
            },
            label: 'Sayfa Başlığı',
            localized: true,
            name: 'heroTitle',
            required: true,
            type: 'text',
        },
        {
            admin: {
                description: 'Kartın içindeki vurgulu slogan',
            },
            label: 'Slogan',
            localized: true,
            name: 'slogan',
            type: 'text',
        },
        {
            admin: {
                description: 'Paragrafları boş satırla ayırın',
            },
            label: 'Giriş Metni',
            localized: true,
            name: 'intro',
            type: 'textarea',
        },
        {
            fields: [
                {
                    label: 'Başlık',
                    name: 'heading',
                    type: 'text',
                },
                {
                    label: 'Metin',
                    name: 'body',
                    type: 'textarea',
                },
            ],
            label: 'Bölümler',
            labels: { plural: 'Bölümler', singular: 'Bölüm' },
            localized: true,
            name: 'sections',
            type: 'array',
        },
        {
            admin: {
                description: 'Kapanış vurgu cümlesi (formun üstünde çıkar)',
            },
            label: 'Kapanış Sözü',
            localized: true,
            name: 'motto',
            type: 'textarea',
        },
        {
            admin: {
                description: 'Tarayıcı sekmesi / Google başlığı',
                position: 'sidebar',
            },
            label: 'SEO Başlık',
            localized: true,
            name: 'seoTitle',
            type: 'text',
        },
        {
            admin: {
                description: 'Google açıklaması (155 karakter)',
                position: 'sidebar',
            },
            label: 'SEO Açıklama',
            localized: true,
            name: 'seoDescription',
            type: 'textarea',
        },
        {
            admin: {
                description: 'Küçükten büyüğe sıralanır',
                position: 'sidebar',
            },
            defaultValue: 0,
            label: 'Sıra',
            name: 'order',
            type: 'number',
        },
    ],
    hooks: { afterChange: [afterChange], afterDelete: [afterDelete] },
    labels: {
        plural: 'Landing Sayfaları',
        singular: 'Landing Sayfası',
    },
    slug: 'landings',
}
