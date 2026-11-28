import type {
    CollectionAfterChangeHook,
    CollectionAfterDeleteHook,
    CollectionConfig,
} from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Post } from '@/payload-types'

import { POSTS_TAG } from '@/lib/blog/blog-cache'

function revalidateBlog(slug?: string) {
    if (process.env.DISABLE_REVALIDATE) return
    try {
        revalidatePath('/blog')
        revalidatePath('/blog/rss.xml')
        revalidatePath('/sitemap.xml')
        revalidatePath('/blog/kategori/[slug]', 'page')
        if (slug) revalidatePath(`/blog/${slug}`)
    } catch {}
    try {
        revalidateTag(POSTS_TAG, 'max')
    } catch {}
}

const afterChange: CollectionAfterChangeHook<Post> = ({ doc }) => {
    revalidateBlog(doc.slug)
    return doc
}

const afterDelete: CollectionAfterDeleteHook<Post> = ({ doc }) => {
    revalidateBlog(doc.slug)
    return doc
}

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
    hooks: { afterChange: [afterChange], afterDelete: [afterDelete] },
    labels: {
        plural: 'Yazılar',
        singular: 'Yazı',
    },
    slug: 'posts',
    versions: { drafts: true },
}
