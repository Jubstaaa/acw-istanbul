import Fuse from 'fuse.js'

import type { PostSearchResult, SearchDoc } from './blog.types'

const MIN_TERM_LENGTH = 3
const RESULT_TEXT_LENGTH = 1800

const lowerTr = (value: unknown) =>
    typeof value === 'string' ? value.toLocaleLowerCase('tr') : value

export function rankPosts(
    docs: SearchDoc[],
    terms: string[],
    limit: number
): PostSearchResult[] {
    const fuse = new Fuse(docs, {
        getFn: (doc, path) => lowerTr(Fuse.config.getFn(doc, path)) as string,
        ignoreLocation: true,
        includeScore: true,
        keys: [
            { name: 'title', weight: 5 },
            { name: 'tags', weight: 3 },
            { name: 'excerpt', weight: 2 },
            { name: 'body', weight: 1 },
        ],
        useExtendedSearch: true,
    })

    return fuse
        .search(terms.map(term => `'${term}`).join(' | '), { limit })
        .map(({ item }) => ({
            slug: item.slug,
            text: item.body.slice(0, RESULT_TEXT_LENGTH),
            title: item.title,
        }))
}

export function searchTerms(query: string): string[] {
    return query
        .toLocaleLowerCase('tr')
        .replaceAll(/[^\p{L}\p{N}\s]/gu, ' ')
        .split(/\s+/)
        .filter(word => word.length >= MIN_TERM_LENGTH)
}
