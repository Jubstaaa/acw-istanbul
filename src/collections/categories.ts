import type { CollectionConfig } from 'payload'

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
    labels: {
        plural: 'Kategoriler',
        singular: 'Kategori',
    },
    slug: 'categories',
}
