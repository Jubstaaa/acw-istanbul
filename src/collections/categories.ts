import type { CollectionConfig } from 'payload'

import { CMS_TAGS, revalidateCollection } from '@/lib/cms/revalidate'

export const Categories: CollectionConfig = {
    access: { read: ({ req }) => Boolean(req.user) },
    admin: { defaultColumns: ['name', 'slug'], useAsTitle: 'name' },
    fields: [
        {
            label: 'Ad',
            name: 'name',
            required: true,
            type: 'text',
        },
        {
            index: true,
            label: 'URL (Slug)',
            name: 'slug',
            required: true,
            type: 'text',
            unique: true,
        },
        {
            label: 'Açıklama',
            name: 'description',
            type: 'textarea',
        },
    ],
    hooks: revalidateCollection([CMS_TAGS.categories, CMS_TAGS.posts]),
    labels: {
        plural: 'Kategoriler',
        singular: 'Kategori',
    },
    slug: 'categories',
}
