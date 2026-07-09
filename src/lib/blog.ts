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
