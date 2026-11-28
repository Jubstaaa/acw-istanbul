import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

import { convertLexicalToPlaintext } from '@payloadcms/richtext-lexical/plaintext'

import type { Media, Post as PostDoc } from '@/payload-types'

import type { PostMeta, SearchDoc } from './blog.types'

export function mediaPath(
    cover: Media | null | number | undefined
): null | string {
    const url = cover && typeof cover === 'object' ? cover.url : null
    if (!url) return null

    const { pathname, search } = new URL(url, 'http://relative.invalid')
    return pathname.startsWith('/api/') ? pathname + search : url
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
        .replaceAll(/[^a-z0-9]+/g, '-')
        .replaceAll(/^-+|-+$/g, '')
}

export function toMeta(doc: PostDoc): PostMeta {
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

function plaintext(content: DefaultTypedEditorState, slug: string): string {
    try {
        return convertLexicalToPlaintext({ data: content })
    } catch (error) {
        console.error(
            `blog: could not convert the content of post "${slug}" to text`,
            error
        )
        return ''
    }
}
