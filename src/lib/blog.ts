import { unstable_cache } from 'next/cache'

import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import { convertLexicalToPlaintext } from '@payloadcms/richtext-lexical/plaintext'
import { getPayload } from 'payload'

import config from '@payload-config'

import { POSTS_TAG } from './blog-cache'

// Payload doc shapes we rely on (generated types are skipped — see AGENTS notes).
interface MediaDoc {
    url?: string | null
}
interface CategoryDoc {
    description?: string | null
    name: string
    slug: string
}
interface PostDoc {
    categories?: (CategoryDoc | string)[] | null
    content: DefaultTypedEditorState
    cover?: MediaDoc | string | null
    createdAt: string
    description?: string | null
    excerpt?: string | null
    publishedAt?: string | null
    slug: string
    tags?: string[] | null
    title: string
    updatedAt: string
}

export interface Category {
    count: number
    description: string
    name: string
    slug: string
}

export interface PostMeta {
    categories: string[]
    categoryNames: string[]
    cover: string | null
    date: string
    description: string
    excerpt: string
    modified?: string
    slug: string
    tags: string[]
    title: string
}

export interface Post extends PostMeta {
    content: DefaultTypedEditorState
}

let cached: Awaited<ReturnType<typeof getPayload>> | null = null
async function db() {
    return (cached ??= await getPayload({ config }))
}

function plaintext(content: DefaultTypedEditorState): string {
    try {
        return convertLexicalToPlaintext({ data: content })
    } catch {
        return ''
    }
}

// Payload builds media URLs from serverURL (absolute). Strip the origin so
// next/image treats them as same-origin paths — no remotePatterns/host config.
function mediaPath(cover: MediaDoc | string | null | undefined): string | null {
    const url = cover && typeof cover === 'object' ? cover.url : null
    if (!url) return null
    return url.replace(/^https?:\/\/[^/]+/, '')
}

function toMeta(doc: PostDoc): PostMeta {
    const cats = Array.isArray(doc.categories) ? doc.categories : []
    return {
        categories: cats.map(c => (typeof c === 'object' ? c.slug : c)),
        categoryNames: cats
            .map(c => (typeof c === 'object' ? c.name : ''))
            .filter((n): n is string => Boolean(n)),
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

// Cached once and reused across requests; invalidated via revalidateTag(POSTS_TAG).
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

// Matches the old WordPress theme's posts-per-page (10 per `/blog/` and `/blog/page/N/`).
export const POSTS_PER_PAGE = 10

export interface PostsPage {
    page: number
    posts: PostMeta[]
    totalDocs: number
    totalPages: number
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

// Cached per page; invalidated via revalidateTag(POSTS_TAG).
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

// Client-side search index: every post's PostMeta + its plaintext body, so the
// browser can filter/rank/paginate with zero server cost. Served by the cached
// route handler at /blog-search-index.json (revalidated via POSTS_TAG when a
// post changes in Payload — same freshness as the rest of the blog).
export interface SearchIndexEntry extends PostMeta {
    body: string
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

// Tags are stored as raw names (no Payload slug), so derive a URL slug on the
// fly — Turkish-aware — for the /blog/etiket/[slug] archive.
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

export interface CategoryPostsPage {
    page: number
    posts: PostMeta[]
    totalDocs: number
    totalPages: number
}

// Paged variant of getPostsByCategory, mirroring getPostsPage's shape so the
// category archive can paginate by path segment the same way the blog list does.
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

// Sidebar "SON YAZILARIMIZ" widget — reuses the already-cached all-posts list.
export async function getRecentPosts(limit = 5): Promise<PostMeta[]> {
    return (await getAllPosts()).slice(0, limit)
}

export interface TagCount {
    count: number
    tag: string
}

// Sidebar "ETİKET BULUTU" widget — aggregated from real post tags (no fabricated data).
// Keeps the most-used tags, then sorts alphabetically for display (matches WP's
// default tag-cloud behaviour: selection by frequency, display by name).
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

// Case-insensitive TR title/description filter over all posts, for the blog
// topbar's search form (`/blog?s=...`).
export async function searchPostsList(query: string): Promise<PostMeta[]> {
    const q = query.trim().toLocaleLowerCase('tr')
    if (!q) return []
    // Full-text-ish match like the old WordPress search: scan title, description,
    // excerpt, tags and category names, and require every search term to appear.
    const terms = q.split(/\s+/).filter(Boolean)
    const [all, docs] = await Promise.all([getAllPosts(), loadSearchDocs()])
    const bodyBySlug = new Map(docs.map(d => [d.slug, d.body]))
    // Score each post so the most relevant surface first: title hits weigh most,
    // then tags/categories, then description/excerpt, then body. Every term must
    // land somewhere (AND match) for the post to appear at all.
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

// Blog list hero — old theme's `#category-random-carousel` picked one random post
// per category on every request. We render statically, so instead we pick the
// newest covered post per category (real content, deterministic across builds).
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

export interface PostSearchResult {
    slug: string
    text: string
    title: string
}

// Plaintext bodies precomputed once and cached; invalidated via revalidateTag(POSTS_TAG).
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

// Lightweight keyword retrieval over all posts (title/tags/excerpt/body) for the chatbot.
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

export const categoryPageCopy = {
    en: { empty: 'No posts in this category yet.', pagination: 'Pagination' },
    tr: { empty: 'Bu kategoride henüz yazı yok.', pagination: 'Sayfalandırma' },
}

export const tagPageCopy = {
    en: { empty: 'No posts with this tag yet.', pagination: 'Pagination' },
    tr: { empty: 'Bu etikette henüz yazı yok.', pagination: 'Sayfalandırma' },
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
