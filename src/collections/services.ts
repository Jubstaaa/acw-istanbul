import type {
    CollectionAfterChangeHook,
    CollectionAfterDeleteHook,
    CollectionConfig,
} from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Service } from '@/payload-types'

import { SERVICES_TAG } from '@/lib/cms-cache'
import { SERVICE_ICON_OPTIONS } from '@/lib/service-icons'

function revalidate() {
    if (process.env.DISABLE_REVALIDATE) return
    try {
        revalidateTag(SERVICES_TAG, 'max')
        revalidatePath('/[locale]/[service]', 'page')
        revalidatePath('/[locale]/neler-yapiyoruz', 'page')
        revalidatePath('/[locale]', 'page')
    } catch {}
}

const afterChange: CollectionAfterChangeHook<Service> = ({ doc }) => {
    revalidate()
    return doc
}

const afterDelete: CollectionAfterDeleteHook<Service> = ({ doc }) => {
    revalidate()
    return doc
}

export const Services: CollectionConfig = {
    access: { read: () => true },
    admin: {
        defaultColumns: ['title', 'slug', 'order'],
        useAsTitle: 'title',
    },
    fields: [
        {
            admin: {
                description:
                    'Sayfa adresi — kod ile eşleşir, DEĞİŞTİRMEYİN (ör. grafik-tasarim)',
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
            label: 'Başlık',
            localized: true,
            name: 'title',
            required: true,
            type: 'text',
        },
        {
            label: 'Alt Başlık',
            localized: true,
            name: 'subtitle',
            type: 'text',
        },
        {
            admin: { description: 'Üstte görünen büyük ikon/görsel' },
            label: 'İkon / Görsel (picto)',
            name: 'picto',
            relationTo: 'media',
            type: 'upload',
        },
        {
            admin: {
                components: {
                    Field: '/components/admin/service-icon-select#ServiceIconSelect',
                },
                description: 'Özellik listesi maddelerinin yanındaki ikon',
            },
            label: 'Liste İkonu',
            name: 'listIcon',
            options: SERVICE_ICON_OPTIONS,
            type: 'select',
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
            fields: [
                {
                    label: 'Madde',
                    name: 'item',
                    type: 'text',
                },
            ],
            label: 'Özellikler',
            labels: { plural: 'Maddeler', singular: 'Madde' },
            localized: true,
            name: 'features',
            type: 'array',
        },
        {
            label: 'Özet',
            localized: true,
            name: 'summary',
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
        plural: 'Hizmetler',
        singular: 'Hizmet',
    },
    slug: 'services',
}
