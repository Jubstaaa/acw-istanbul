import type { CollectionConfig } from 'payload'

export const Categories: CollectionConfig = {
    access: { read: ({ req }) => Boolean(req.user) },
    admin: { defaultColumns: ['name', 'slug'], useAsTitle: 'name' },
    fields: [
        { name: 'name', required: true, type: 'text' },
        {
            index: true,
            name: 'slug',
            required: true,
            type: 'text',
            unique: true,
        },
        { name: 'description', type: 'textarea' },
    ],
    slug: 'categories',
}
