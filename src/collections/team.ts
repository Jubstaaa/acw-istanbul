import type { CollectionConfig } from 'payload'

import { CMS_TAGS, revalidateCollection } from '@/lib/cms/revalidate'

export const Team: CollectionConfig = {
    access: { read: () => true },
    admin: {
        defaultColumns: ['name', 'role', 'order'],
        useAsTitle: 'name',
    },
    fields: [
        {
            label: 'İsim',
            name: 'name',
            required: true,
            type: 'text',
        },
        {
            admin: { description: 'Kod adı (ör. Mr. Boss)' },
            label: 'Kod Adı',
            name: 'code',
            type: 'text',
        },
        {
            label: 'Ünvan',
            localized: true,
            name: 'role',
            type: 'text',
        },
        {
            label: 'Biyografi',
            localized: true,
            name: 'bio',
            type: 'textarea',
        },
        {
            label: 'Fotoğraf',
            name: 'photo',
            relationTo: 'media',
            type: 'upload',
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
    hooks: revalidateCollection([CMS_TAGS.team]),
    labels: {
        plural: 'Ekip',
        singular: 'Ekip Üyesi',
    },
    slug: 'team',
}
