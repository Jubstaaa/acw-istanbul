import { cache } from 'react'

import { unstable_cache } from 'next/cache'

import config from '@payload-config'
import { getPayload } from 'payload'

import { CMS_TAGS, postTag } from '@/lib/cms-cache'
import type { Post as PostDoc } from '@/payload-types'

import type {
    Category,
    CategoryPostsPage,
    Post,
    PostMeta,
    PostSearchResult,
    PostsPage,
    TagCount,
} from './blog.types'
import { slugifyTag, toMeta, toSearchDoc } from './blog.utils'

const POSTS_PER_PAGE = 10

export type {
    Category,
    CategoryPostsPage,
    Post,
    PostMeta,
    PostSearchResult,
    PostsPage,
    TagCount,
} from './blog.types'
export { slugifyTag } from './blog.utils'

let cached: Awaited<ReturnType<typeof getPayload>> | null = null
async function db() {
    return (cached ??= await getPayload({ config }))
}

async function allDocs(depth: number): Promise<PostDoc[]> {
    const payload = await db()
    const res = await payload.find({
        collection: 'posts',
        depth,
        limit: 1000,
        pagination: false,
        sort: '-publishedAt',
        where: { _status: { equals: 'published' } },
    })
    return res.docs
}

const loadAllMeta = unstable_cache(
    async () => (await allDocs(1)).map(toMeta),
    ['blog-all-meta'],
    {
        tags: [CMS_TAGS.posts],
    }
)

export async function getAllPosts(): Promise<PostMeta[]> {
    return loadAllMeta()
}

async function loadPostsPage(page: number): Promise<PostsPage> {
    const payload = await db()
    const res = await payload.find({
        collection: 'posts',
        depth: 1,
        limit: POSTS_PER_PAGE,
        page,
        sort: '-publishedAt',
        where: { _status: { equals: 'published' } },
    })
    return {
        page: res.page ?? page,
        posts: res.docs.map(toMeta),
        totalDocs: res.totalDocs,
        totalPages: res.totalPages,
    }
}

const cachedPostsPage = unstable_cache(loadPostsPage, ['blog-posts-page'], {
    tags: [CMS_TAGS.posts],
})

export async function getPostsPage(page: number): Promise<PostsPage> {
    return cachedPostsPage(page)
}

export async function getPostSlugs(): Promise<string[]> {
    return (await loadAllMeta()).map(p => p.slug)
}

async function loadPost(slug: string): Promise<Post | null> {
    const payload = await db()
    const res = await payload.find({
        collection: 'posts',
        depth: 1,
        limit: 1,
        where: { _status: { equals: 'published' }, slug: { equals: slug } },
    })
    const doc = res.docs[0]
    if (!doc) return null
    return { ...toMeta(doc), content: doc.content ?? null }
}

// Tagged with the post's own tag, which its hook expires at once, and with
// `posts`, which media and category edits expire.
export const getPost = cache(
    async (slug: string): Promise<Post | undefined> =>
        (await unstable_cache(loadPost, ['blog-post'], {
            tags: [CMS_TAGS.posts, postTag(slug)],
        })(slug)) ?? undefined
)

async function getPostsByCategory(categorySlug: string): Promise<PostMeta[]> {
    return (await getAllPosts()).filter(p =>
        p.categories.includes(categorySlug)
    )
}

async function getPostsByTag(tagSlug: string): Promise<PostMeta[]> {
    return (await getAllPosts()).filter(p =>
        p.tags.some(t => slugifyTag(t) === tagSlug)
    )
}

export async function getTagBySlug(
    tagSlug: string
): Promise<string | undefined> {
    for (const p of await getAllPosts()) {
        const match = p.tags.find(t => slugifyTag(t) === tagSlug)
        if (match) return match
    }
    return undefined
}

export async function getPostsByCategoryPage(
    categorySlug: string,
    page: number
): Promise<CategoryPostsPage> {
    const all = await getPostsByCategory(categorySlug)
    const totalDocs = all.length
    const totalPages = Math.max(1, Math.ceil(totalDocs / POSTS_PER_PAGE))
    const posts = all.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE)
    return { page, posts, totalDocs, totalPages }
}

export async function getRelatedPosts(
    slug: string,
    limit = 3
): Promise<PostMeta[]> {
    const [current, all] = await Promise.all([getPost(slug), getAllPosts()])
    if (!current) return []
    return all
        .filter(p => p.slug !== slug)
        .map(p => ({
            post: p,
            score: p.categories.filter(c => current.categories.includes(c))
                .length,
        }))
        .sort(
            (a, b) =>
                b.score - a.score ||
                +new Date(b.post.date) - +new Date(a.post.date)
        )
        .slice(0, limit)
        .map(s => s.post)
}

export async function getRecentPosts(limit = 5): Promise<PostMeta[]> {
    return (await getAllPosts()).slice(0, limit)
}

export async function getTagCloud(limit = 40): Promise<TagCount[]> {
    const posts = await getAllPosts()
    const counts = new Map<string, number>()
    for (const post of posts) {
        for (const tag of post.tags) {
            counts.set(tag, (counts.get(tag) ?? 0) + 1)
        }
    }
    return Array.from(counts, ([tag, count]) => ({ count, tag }))
        .sort((a, b) => b.count - a.count)
        .slice(0, limit)
        .sort((a, b) => a.tag.localeCompare(b.tag, 'tr'))
}

const loadCategories = unstable_cache(
    async () => {
        const payload = await db()
        const res = await payload.find({
            collection: 'categories',
            limit: 1000,
            pagination: false,
        })
        return res.docs.map(c => ({
            description: c.description ?? '',
            name: c.name,
            slug: c.slug,
        }))
    },
    ['blog-categories'],
    { tags: [CMS_TAGS.categories] }
)

export async function getCategoriesWithCounts(): Promise<Category[]> {
    const [cats, posts] = await Promise.all([loadCategories(), getAllPosts()])
    return cats
        .map(c => ({
            ...c,
            count: posts.filter(p => p.categories.includes(c.slug)).length,
        }))
        .filter(c => c.count > 0)
        .sort((a, b) => a.name.localeCompare(b.name, 'tr'))
}

export async function getFeaturedByCategory(): Promise<PostMeta[]> {
    const [categories, posts] = await Promise.all([
        getCategoriesWithCounts(),
        getAllPosts(),
    ])
    const used = new Set<string>()
    const featured: PostMeta[] = []
    for (const category of categories) {
        const post = posts.find(
            p =>
                p.cover &&
                p.categories.includes(category.slug) &&
                !used.has(p.slug)
        )
        if (post) {
            used.add(post.slug)
            featured.push(post)
        }
    }
    return featured
}

export const getSearchDocs = unstable_cache(
    async () => (await allDocs(1)).map(toSearchDoc),
    ['blog-search-docs'],
    { tags: [CMS_TAGS.posts] }
)

export async function searchPosts(
    query: string,
    limit = 3
): Promise<PostSearchResult[]> {
    const terms = query
        .toLocaleLowerCase('tr')
        .replace(/[^\p{L}\p{N}\s]/gu, ' ')
        .split(/\s+/)
        .filter(w => w.length > 2)
    if (!terms.length) return []

    const docs = await getSearchDocs()
    const scored = docs.map(d => {
        const title = d.title.toLocaleLowerCase('tr')
        const tags = d.tags.toLocaleLowerCase('tr')
        const excerpt = d.excerpt.toLocaleLowerCase('tr')
        const body = d.body.toLocaleLowerCase('tr')
        let score = 0
        for (const term of terms) {
            if (title.includes(term)) score += 5
            if (tags.includes(term)) score += 3
            if (excerpt.includes(term)) score += 2
            score += Math.min(body.split(term).length - 1, 5)
        }
        return { d, score }
    })

    return scored
        .filter(s => s.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map(s => ({
            slug: s.d.slug,
            text: s.d.body.slice(0, 1800),
            title: s.d.title,
        }))
}

export async function getPostsByTagPage(
    tagSlug: string,
    page: number
): Promise<CategoryPostsPage> {
    const all = await getPostsByTag(tagSlug)
    const totalDocs = all.length
    const totalPages = Math.max(1, Math.ceil(totalDocs / POSTS_PER_PAGE))
    const posts = all.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE)
    return { page, posts, totalDocs, totalPages }
}
