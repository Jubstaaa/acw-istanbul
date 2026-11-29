import type { CollectionConfig } from 'payload'

import { CMS_TAGS, revalidateCollection } from '@/lib/cms/revalidate'

export const References: CollectionConfig = {
    access: { read: () => true },
    admin: {
        defaultColumns: ['name', 'href', 'order'],
        useAsTitle: 'name',
    },
    fields: [
        {
            label: 'Marka Adı',
            name: 'name',
            required: true,
            type: 'text',
        },
        {
            label: 'Logo',
            name: 'logo',
            relationTo: 'media',
            type: 'upload',
        },
        {
            admin: { description: 'Markanın web sitesi (opsiyonel)' },
            label: 'Bağlantı (URL)',
            name: 'href',
            type: 'text',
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
    hooks: revalidateCollection([CMS_TAGS.references]),
    labels: {
        plural: 'Referanslar',
        singular: 'Referans',
    },
    slug: 'references',
}
