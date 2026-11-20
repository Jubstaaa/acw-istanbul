import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import { convertLexicalToPlaintext } from '@payloadcms/richtext-lexical/plaintext'

import type { Media, Post as PostDoc } from '@/payload-types'

import type { PostMeta, SearchDoc } from './blog.types'

function plaintext(content: DefaultTypedEditorState, slug: string): string {
    try {
        return convertLexicalToPlaintext({ data: content })
    } catch (error) {
        // Search and the excerpt fallback lose this post's text, but the page
        // itself still renders, so log it rather than fail the whole list.
        console.error(
            `blog: could not convert the content of post "${slug}" to text`,
            error
        )
        return ''
    }
}

export function toSearchDoc(doc: PostDoc): SearchDoc {
    return {
        body: doc.content ? plaintext(doc.content, doc.slug) : '',
        excerpt: doc.excerpt ?? '',
        slug: doc.slug,
        tags: (doc.tags ?? []).join(' '),
        title: doc.title,
        updatedAt: doc.updatedAt,
    }
}

export function mediaPath(
    cover: Media | number | null | undefined
): string | null {
    const url = cover && typeof cover === 'object' ? cover.url : null
    if (!url) return null
    // Payload prefixes its own file route with serverURL — strip that so the URL
    // works whichever hostname served the page. With the S3 adapter on, url is
    // an absolute Spaces CDN URL instead, and must be left intact.
    const { pathname, search } = new URL(url, 'http://relative.invalid')
    return pathname.startsWith('/api/') ? pathname + search : url
}

export function toMeta(doc: PostDoc): PostMeta {
    // Unpopulated relations are bare ids, which carry neither slug nor name.
    const cats = (doc.categories ?? []).filter(c => typeof c === 'object')
    return {
        categories: cats.map(c => c.slug),
        categoryNames: cats.map(c => c.name).filter(Boolean),
        cover: mediaPath(doc.cover),
        date: doc.publishedAt ?? doc.createdAt,
        description: doc.description ?? '',
        excerpt: doc.excerpt ?? '',
        modified: doc.updatedAt,
        slug: doc.slug,
        tags: doc.tags ?? [],
        title: doc.title,
    }
}

export function slugifyTag(name: string): string {
    return name
        .toLowerCase()
        .replaceAll('ı', 'i')
        .replaceAll('i̇', 'i')
        .replaceAll('ğ', 'g')
        .replaceAll('ü', 'u')
        .replaceAll('ş', 's')
        .replaceAll('ö', 'o')
        .replaceAll('ç', 'c')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
}
