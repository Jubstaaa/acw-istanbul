import type { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
    slug: 'posts',
    admin: {
        useAsTitle: 'title',
        defaultColumns: ['title', 'slug', 'publishedAt', '_status'],
    },
    access: { read: () => true },
    versions: { drafts: true },
    fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'slug', type: 'text', required: true, unique: true, index: true },
        {
            name: 'publishedAt',
            type: 'date',
            admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } },
        },
        { name: 'excerpt', type: 'textarea' },
        { name: 'description', type: 'textarea', admin: { description: 'SEO meta açıklaması' } },
        { name: 'cover', type: 'upload', relationTo: 'media' },
        { name: 'categories', type: 'relationship', relationTo: 'categories', hasMany: true },
        { name: 'tags', type: 'text', hasMany: true },
        { name: 'content', type: 'richText' },
        {
            name: 'wpId',
            type: 'number',
            admin: { position: 'sidebar', readOnly: true, description: 'Eski WordPress ID' },
        },
    ],
}
