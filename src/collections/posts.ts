import { revalidatePath, revalidateTag } from 'next/cache'

import type {
    CollectionAfterChangeHook,
    CollectionAfterDeleteHook,
    CollectionConfig,
} from 'payload'

import { POSTS_TAG } from '@/lib/blog-cache'

// On-demand ISR: pages are fully static and only regenerate when content changes.
function revalidateBlog(slug?: string) {
    if (process.env.DISABLE_REVALIDATE) return
    // Static pages — reliable, on-demand.
    try {
        revalidatePath('/blog')
        revalidatePath('/blog/rss.xml')
        revalidatePath('/sitemap.xml')
        revalidatePath('/blog/kategori/[slug]', 'page')
        if (slug) revalidatePath(`/blog/${slug}`)
    } catch {
        // Called outside a Next request scope (e.g. the migration script) — ignore.
    }
    // Chatbot data cache (has a 1h TTL fallback if this no-ops).
    try {
        revalidateTag(POSTS_TAG, 'max')
    } catch {
        // ignore
    }
}

const afterChange: CollectionAfterChangeHook = ({ doc }) => {
    revalidateBlog(doc?.slug as string | undefined)
    return doc
}

const afterDelete: CollectionAfterDeleteHook = ({ doc }) => {
    revalidateBlog(doc?.slug as string | undefined)
    return doc
}

export const Posts: CollectionConfig = {
    // Public REST/GraphQL locked to authenticated users; the site reads via the
    // Local API (overrideAccess) so rendering is unaffected.
    access: { read: ({ req }) => Boolean(req.user) },
    admin: {
        defaultColumns: ['title', 'slug', 'publishedAt', '_status'],
        useAsTitle: 'title',
    },
    fields: [
        { name: 'title', required: true, type: 'text' },
        {
            index: true,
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
            name: 'publishedAt',
            type: 'date',
        },
        { name: 'excerpt', type: 'textarea' },
        {
            admin: { description: 'SEO meta açıklaması' },
            name: 'description',
            type: 'textarea',
        },
        { name: 'cover', relationTo: 'media', type: 'upload' },
        {
            hasMany: true,
            name: 'categories',
            relationTo: 'categories',
            type: 'relationship',
        },
        { hasMany: true, name: 'tags', type: 'text' },
        { name: 'content', type: 'richText' },
    ],
    hooks: { afterChange: [afterChange], afterDelete: [afterDelete] },
    slug: 'posts',
    versions: { drafts: true },
}
