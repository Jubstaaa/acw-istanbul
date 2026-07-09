import { posts as allPosts, type Post as VelitePost } from '#velite'
import categoriesData from '@/content/categories.json'

export type Post = VelitePost
export type PostMeta = Omit<VelitePost, 'content' | 'metadata'>

export interface Category {
    slug: string
    name: string
    count: number
    description: string
}

export const categories = categoriesData as Category[]

const sorted = [...allPosts].sort((a, b) => +new Date(b.date) - +new Date(a.date))

export function getAllPosts(): PostMeta[] {
    return sorted.map(({ content, metadata, ...meta }) => {
        void content
        void metadata
        return meta
    })
}

export function getPostSlugs(): string[] {
    return sorted.map((p) => p.slug)
}

export function getPost(slug: string): Post | undefined {
    return sorted.find((p) => p.slug === slug)
}

export function getPostsByCategory(categorySlug: string): PostMeta[] {
    return getAllPosts().filter((p) => p.categories.includes(categorySlug))
}

export function getRelatedPosts(slug: string, limit = 3): PostMeta[] {
    const current = getPost(slug)
    if (!current) return []
    return getAllPosts()
        .filter((p) => p.slug !== slug)
        .map((p) => ({
            post: p,
            score: p.categories.filter((c) => current.categories.includes(c)).length,
        }))
        .sort((a, b) => b.score - a.score || +new Date(b.post.date) - +new Date(a.post.date))
        .slice(0, limit)
        .map((s) => s.post)
}

export function getCategoriesWithCounts(): Category[] {
    return categories.filter((c) => c.count > 0)
}

function stripHtml(html: string): string {
    return html
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&#8217;|&#8216;/g, "'")
        .replace(/\s+/g, ' ')
        .trim()
}

export interface PostSearchResult {
    title: string
    slug: string
    text: string
}

// Lightweight keyword retrieval over all posts (title/tags/excerpt/body) for the chatbot.
export function searchPosts(query: string, limit = 3): PostSearchResult[] {
    const terms = query
        .toLocaleLowerCase('tr')
        .replace(/[^\p{L}\p{N}\s]/gu, ' ')
        .split(/\s+/)
        .filter((w) => w.length > 2)
    if (!terms.length) return []

    const scored = sorted.map((p) => {
        const title = p.title.toLocaleLowerCase('tr')
        const tags = p.tags.join(' ').toLocaleLowerCase('tr')
        const excerpt = p.excerpt.toLocaleLowerCase('tr')
        const body = stripHtml(p.content).toLocaleLowerCase('tr')
        let score = 0
        for (const term of terms) {
            if (title.includes(term)) score += 5
            if (tags.includes(term)) score += 3
            if (excerpt.includes(term)) score += 2
            const m = body.split(term).length - 1
            score += Math.min(m, 5)
        }
        return { p, score }
    })

    return scored
        .filter((s) => s.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map((s) => ({
            title: s.p.title,
            slug: s.p.slug,
            text: stripHtml(s.p.content).slice(0, 1800),
        }))
}
