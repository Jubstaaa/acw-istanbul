import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, CollectionConfig } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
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
    hooks: { afterChange: [afterChange], afterDelete: [afterDelete] },
    slug: 'posts',
    admin: {
        useAsTitle: 'title',
        defaultColumns: ['title', 'slug', 'publishedAt', '_status'],
    },
    // Public REST/GraphQL locked to authenticated users; the site reads via the
    // Local API (overrideAccess) so rendering is unaffected.
    access: { read: ({ req }) => Boolean(req.user) },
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
    ],
}
