import type { CollectionConfig } from 'payload'

import { CMS_TAGS, revalidateCollection } from '@/lib/cms/revalidate'

export const Faq: CollectionConfig = {
    access: { read: () => true },
    admin: {
        defaultColumns: ['question', 'order'],
        useAsTitle: 'question',
    },
    fields: [
        {
            label: 'Soru',
            localized: true,
            name: 'question',
            required: true,
            type: 'text',
        },
        {
            label: 'Cevap',
            localized: true,
            name: 'answer',
            required: true,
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
    hooks: revalidateCollection([CMS_TAGS.faq]),
    labels: {
        plural: 'Sıkça Sorulan Sorular',
        singular: 'Soru',
    },
    slug: 'faq',
}
