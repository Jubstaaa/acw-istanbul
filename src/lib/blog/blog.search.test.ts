import { describe, expect, test } from 'bun:test'

import type { SearchDoc } from './blog.types'

import { rankPosts, searchTerms } from './blog.search'

const doc = (slug: string, extra: Partial<SearchDoc> = {}): SearchDoc => ({
    body: '',
    excerpt: '',
    slug,
    tags: '',
    title: slug,
    updatedAt: '2026-01-01',
    ...extra,
})

describe('searchTerms', () => {
    test('lowercases in Turkish, strips punctuation and drops short words', () => {
        expect(searchTerms('İstanbul, SEO! ve de ıslak')).toEqual([
            'istanbul',
            'seo',
            'ıslak',
        ])
    })
})

describe('rankPosts', () => {
    test('ranks a title hit above a body hit', () => {
        const found = rankPosts(
            [
                doc('body', { body: 'uzun bir yazı seo hakkında' }),
                doc('title', { title: 'SEO rehberi' }),
            ],
            ['seo'],
            3
        )
        expect(found.map(f => f.slug)).toEqual(['title', 'body'])
    })

    test('matches dotted and dotless Turkish capitals', () => {
        const found = rankPosts(
            [
                doc('a', { title: 'İSTANBUL ajansı' }),
                doc('b', { title: 'IŞIK tasarım' }),
            ],
            ['istanbul', 'ışık'],
            3
        )
        expect(found.map(f => f.slug).sort()).toEqual(['a', 'b'])
    })

    test('matches any term, honors the limit and truncates the text', () => {
        const docs = ['x1', 'x2', 'x3'].map(slug =>
            doc(slug, { body: `seo ${'a'.repeat(3000)}` })
        )
        const found = rankPosts(docs, ['seo', 'bulunmayan'], 2)
        expect(found).toHaveLength(2)
        expect(found[0]?.text).toHaveLength(1800)
    })

    test('returns nothing when no term occurs', () => {
        expect(rankPosts([doc('a')], ['yokkelime'], 3)).toEqual([])
    })
})
