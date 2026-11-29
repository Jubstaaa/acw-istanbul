import { beforeEach, describe, expect, mock, test } from 'bun:test'

import { CMS_TAGS, postTag } from '@/lib/cms/revalidate'

interface FindArgs {
    collection: string
    limit?: number
    page?: number
    where?: { slug?: { equals: string } }
}

const seo = { name: 'SEO', slug: 'seo' }
const web = { name: 'Web', slug: 'web' }
const social = { name: 'Sosyal Medya', slug: 'sosyal' }

const post = (
    slug: string,
    publishedAt: string,
    categories: object[],
    extra: object = {}
) => ({
    categories,
    content: null,
    cover: { url: `https://cdn.example/${slug}.webp` },
    createdAt: publishedAt,
    excerpt: '',
    publishedAt,
    slug,
    tags: [],
    title: slug,
    updatedAt: publishedAt,
    ...extra,
})

const posts = [
    post('a', '2026-03-01', [seo, web], {
        tags: ['Dijital Pazarlama', 'SEO'],
        title: 'Teknik SEO rehberi',
    }),
    post('b', '2026-02-01', [seo], {
        excerpt: 'Arama motoru optimizasyonu',
        tags: ['SEO'],
    }),
    post('c', '2026-01-01', [web], { cover: null }),
    post('d', '2025-12-01', [web]),
]

const find = mock(async ({ collection, limit, page, where }: FindArgs) => {
    if (collection === 'categories') return { docs: [web, seo, social] }
    if (where?.slug) {
        return { docs: posts.filter(p => p.slug === where.slug?.equals) }
    }
    if (page && limit) {
        return {
            docs: posts.slice((page - 1) * limit, page * limit),
            page,
            totalDocs: posts.length,
            totalPages: Math.ceil(posts.length / limit),
        }
    }
    return { docs: posts }
})
void mock.module('payload', () => ({ getPayload: async () => ({ find }) }))
void mock.module('@payload-config', () => ({ default: {} }))
const actualCache = await import('next/cache')
const unstableCache = mock<
    (fn: unknown, key: string[], options: { tags: string[] }) => unknown
>(fn => fn)
void mock.module('next/cache', () => ({
    ...actualCache,
    unstable_cache: unstableCache,
}))

const blog = await import('./blog')

const slugs = (list: { slug: string }[]) => list.map(p => p.slug)

beforeEach(() => find.mockClear())

describe('getPost', () => {
    test("caches under the post's own tag and the posts tag", async () => {
        unstableCache.mockClear()
        expect(await blog.getPost('missing')).toBeUndefined()
        const tags = unstableCache.mock.calls.map(([, , o]) => o.tags)
        expect(tags).toContainEqual([CMS_TAGS.posts, postTag('missing')])
    })

    test('returns the published post with its content', async () => {
        const found = await blog.getPost('a')
        expect(found?.title).toBe('Teknik SEO rehberi')
        expect(found?.categories).toEqual(['seo', 'web'])
        expect(found?.content).toBeNull()
    })
})

describe('lists', () => {
    test('all posts and their slugs, newest first', async () => {
        expect(slugs(await blog.getAllPosts())).toEqual(['a', 'b', 'c', 'd'])
        expect(await blog.getPostSlugs()).toEqual(['a', 'b', 'c', 'd'])
    })

    test('a page of posts with its totals', async () => {
        const page = await blog.getPostsPage(1)
        expect(page.totalDocs).toBe(4)
        expect(slugs(page.posts)).toEqual(['a', 'b', 'c', 'd'])
    })

    test('recent posts honour the limit', async () => {
        expect(slugs(await blog.getRecentPosts(2))).toEqual(['a', 'b'])
    })

    test('a category page holds only that category', async () => {
        const page = await blog.getPostsByCategoryPage('web', 1)
        expect(slugs(page.posts)).toEqual(['a', 'c', 'd'])
        expect(page).toMatchObject({ page: 1, totalDocs: 3, totalPages: 1 })
    })

    test('an empty category still has one page', async () => {
        const page = await blog.getPostsByCategoryPage('nothing', 1)
        expect(page).toMatchObject({ posts: [], totalPages: 1 })
    })
})

describe('tags', () => {
    test('a tag slug resolves to its Turkish name and its posts', async () => {
        expect(await blog.getTagBySlug('dijital-pazarlama')).toBe(
            'Dijital Pazarlama'
        )
        expect(await blog.getTagBySlug('yok')).toBeUndefined()
        const page = await blog.getPostsByTagPage('seo', 1)
        expect(slugs(page.posts)).toEqual(['a', 'b'])
    })

    test('the tag cloud counts each tag, sorted by name', async () => {
        expect(await blog.getTagCloud()).toEqual([
            { count: 1, tag: 'Dijital Pazarlama' },
            { count: 2, tag: 'SEO' },
        ])
    })
})

describe('related posts', () => {
    test('shared categories first, then the newest, never the post itself', async () => {
        expect(slugs(await blog.getRelatedPosts('c', 2))).toEqual(['a', 'd'])
    })

    test('an unknown post has none', async () => {
        expect(await blog.getRelatedPosts('missing')).toEqual([])
    })
})

describe('categories', () => {
    test('only categories with posts, with counts, sorted by name', async () => {
        expect(await blog.getCategoriesWithCounts()).toEqual([
            { count: 2, description: '', name: 'SEO', slug: 'seo' },
            { count: 3, description: '', name: 'Web', slug: 'web' },
        ])
    })

    test('one featured post with a cover per category, never twice', async () => {
        expect(slugs(await blog.getFeaturedByCategory())).toEqual(['a', 'd'])
    })
})

describe('searchPosts', () => {
    test('ranks title matches above excerpt matches', async () => {
        const found = await blog.searchPosts('seo optimizasyonu')
        expect(slugs(found)).toEqual(['a', 'b'])
    })

    test('ignores a query of short words', async () => {
        expect(await blog.searchPosts('ve de')).toEqual([])
        expect(find).not.toHaveBeenCalled()
    })
})
