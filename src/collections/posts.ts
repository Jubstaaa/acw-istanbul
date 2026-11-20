import type { CollectionConfig } from 'payload'

import { CMS_TAGS, revalidateCollection } from '@/lib/cms-cache'

export const Posts: CollectionConfig = {
    access: { read: ({ req }) => Boolean(req.user) },
    admin: {
        defaultColumns: ['title', 'slug', 'publishedAt', '_status'],
        useAsTitle: 'title',
    },
    fields: [
        {
            label: 'Başlık',
            name: 'title',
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
            admin: {
                date: { pickerAppearance: 'dayAndTime' },
                position: 'sidebar',
            },
            label: 'Yayın Tarihi',
            name: 'publishedAt',
            type: 'date',
        },
        {
            label: 'Özet',
            name: 'excerpt',
            type: 'textarea',
        },
        {
            admin: { description: 'SEO meta açıklaması' },
            label: 'Açıklama',
            name: 'description',
            type: 'textarea',
        },
        {
            label: 'Kapak Görseli',
            name: 'cover',
            relationTo: 'media',
            type: 'upload',
        },
        {
            hasMany: true,
            label: 'Kategoriler',
            name: 'categories',
            relationTo: 'categories',
            type: 'relationship',
        },
        {
            hasMany: true,
            label: 'Etiketler',
            name: 'tags',
            type: 'text',
        },
        {
            label: 'İçerik',
            name: 'content',
            type: 'richText',
        },
    ],
    hooks: revalidateCollection([CMS_TAGS.posts]),
    labels: {
        plural: 'Yazılar',
        singular: 'Yazı',
    },
    slug: 'posts',
    versions: { drafts: true },
}
