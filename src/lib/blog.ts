import { unstable_cache } from 'next/cache'

import { getPayload } from 'payload'

import config from '@payload-config'

import { POSTS_TAG } from './blog-cache'
import { POSTS_PER_PAGE } from './blog.constants'
import type {
    Category,
    CategoryDoc,
    CategoryPostsPage,
    Post,
    PostDoc,
    PostMeta,
    PostSearchResult,
    PostsPage,
    SearchIndexEntry,
    TagCount,
} from './blog.types'
import { plaintext, slugifyTag, toMeta } from './blog.utils'

export { categoryPageCopy, POSTS_PER_PAGE, tagPageCopy } from './blog.constants'
export type {
    Category,
    CategoryPostsPage,
    Post,
    PostMeta,
    PostSearchResult,
    PostsPage,
    SearchIndexEntry,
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
    return res.docs as unknown as PostDoc[]
}

const loadAllMeta = unstable_cache(
    async () => (await allDocs(1)).map(toMeta),
    ['blog-all-meta'],
    {
        tags: [POSTS_TAG],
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
        posts: (res.docs as unknown as PostDoc[]).map(toMeta),
        totalDocs: res.totalDocs,
        totalPages: res.totalPages,
    }
}

const cachedPostsPage = unstable_cache(loadPostsPage, ['blog-posts-page'], {
    tags: [POSTS_TAG],
})

export async function getPostsPage(page: number): Promise<PostsPage> {
    return cachedPostsPage(page)
}

export async function getPostSlugs(): Promise<string[]> {
    return (await loadAllMeta()).map(p => p.slug)
}

export async function getPost(slug: string): Promise<Post | undefined> {
    const payload = await db()
    const res = await payload.find({
        collection: 'posts',
        depth: 1,
        limit: 1,
        where: { _status: { equals: 'published' }, slug: { equals: slug } },
    })
    const doc = res.docs[0] as unknown as PostDoc | undefined
    if (!doc) return undefined
    return { ...toMeta(doc), content: doc.content }
}

export async function getSearchIndex(): Promise<SearchIndexEntry[]> {
    const [all, docs] = await Promise.all([getAllPosts(), loadSearchDocs()])
    const bodyBySlug = new Map(docs.map(d => [d.slug, d.body]))
    return all.map(p => ({
        ...p,
        body: (bodyBySlug.get(p.slug) ?? '').slice(0, 2000),
    }))
}

export async function getPostsByCategory(
    categorySlug: string
): Promise<PostMeta[]> {
    return (await getAllPosts()).filter(p =>
        p.categories.includes(categorySlug)
    )
}

export async function getPostsByTag(tagSlug: string): Promise<PostMeta[]> {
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

export async function getAllTagSlugs(): Promise<string[]> {
    const set = new Set<string>()
    for (const p of await getAllPosts())
        for (const t of p.tags) set.add(slugifyTag(t))
    return Array.from(set)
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

export async function getCategoriesWithCounts(): Promise<Category[]> {
    const payload = await db()
    const [cats, posts] = await Promise.all([
        payload.find({
            collection: 'categories',
            limit: 1000,
            pagination: false,
        }),
        getAllPosts(),
    ])
    return (cats.docs as unknown as CategoryDoc[])
        .map(c => ({
            count: posts.filter(p => p.categories.includes(c.slug)).length,
            description: c.description ?? '',
            name: c.name,
            slug: c.slug,
        }))
        .filter(c => c.count > 0)
        .sort((a, b) => a.name.localeCompare(b.name, 'tr'))
}

export async function searchPostsList(query: string): Promise<PostMeta[]> {
    const q = query.trim().toLocaleLowerCase('tr')
    if (!q) return []
    const terms = q.split(/\s+/).filter(Boolean)
    const [all, docs] = await Promise.all([getAllPosts(), loadSearchDocs()])
    const bodyBySlug = new Map(docs.map(d => [d.slug, d.body]))
    return all
        .map(p => {
            const title = p.title.toLocaleLowerCase('tr')
            const meta = [...(p.tags ?? []), ...(p.categoryNames ?? [])]
                .join(' ')
                .toLocaleLowerCase('tr')
            const desc =
                `${p.description ?? ''} ${p.excerpt ?? ''}`.toLocaleLowerCase(
                    'tr'
                )
            const body = (bodyBySlug.get(p.slug) ?? '').toLocaleLowerCase('tr')
            let score = 0
            let allMatch = true
            for (const term of terms) {
                let s = 0
                if (title.includes(term)) s += 10
                if (meta.includes(term)) s += 4
                if (desc.includes(term)) s += 3
                if (body.includes(term)) s += 1
                if (s === 0) allMatch = false
                score += s
            }
            return { allMatch, post: p, score }
        })
        .filter(x => x.allMatch)
        .sort((a, b) => b.score - a.score)
        .map(x => x.post)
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

const loadSearchDocs = unstable_cache(
    async () =>
        (await allDocs(1)).map(d => ({
            body: plaintext(d.content),
            excerpt: d.excerpt ?? '',
            slug: d.slug,
            tags: (d.tags ?? []).join(' '),
            title: d.title,
        })),
    ['blog-search-docs'],
    { tags: [POSTS_TAG] }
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

    const docs = await loadSearchDocs()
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
