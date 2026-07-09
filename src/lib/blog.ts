import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import categoriesData from '@/content/categories.json'

const BLOG_DIR = path.join(process.cwd(), 'src/content/blog')

export interface PostMeta {
    slug: string
    title: string
    date: string
    modified: string
    excerpt: string
    description: string
    categories: string[]
    categoryNames: string[]
    tags: string[]
    cover: string | null
    readingMinutes: number
}

export interface Post extends PostMeta {
    content: string
}

export interface Category {
    slug: string
    name: string
    count: number
    description: string
}

export const categories = categoriesData as Category[]

let cache: Post[] | null = null

function loadAll(): Post[] {
    if (cache) return cache
    const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith('.mdx'))
    const posts = files.map((file) => {
        const raw = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8')
        const { data, content } = matter(raw)
        return {
            slug: data.slug ?? file.replace(/\.mdx$/, ''),
            title: data.title ?? '',
            date: data.date ?? '',
            modified: data.modified ?? data.date ?? '',
            excerpt: data.excerpt ?? '',
            description: data.description ?? data.excerpt ?? '',
            categories: data.categories ?? [],
            categoryNames: data.categoryNames ?? [],
            tags: data.tags ?? [],
            cover: data.cover ?? null,
            readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
            content,
        } satisfies Post
    })
    posts.sort((a, b) => +new Date(b.date) - +new Date(a.date))
    cache = posts
    return posts
}

export function getAllPosts(): PostMeta[] {
    return loadAll().map((post) => {
        const { content, ...meta } = post
        void content
        return meta
    })
}

export function getPostSlugs(): string[] {
    return loadAll().map((p) => p.slug)
}

export function getPost(slug: string): Post | undefined {
    return loadAll().find((p) => p.slug === slug)
}

export function getPostsByCategory(categorySlug: string): PostMeta[] {
    return getAllPosts().filter((p) => p.categories.includes(categorySlug))
}

export function getRelatedPosts(slug: string, limit = 3): PostMeta[] {
    const current = getPost(slug)
    if (!current) return []
    const scored = getAllPosts()
        .filter((p) => p.slug !== slug)
        .map((p) => ({
            post: p,
            score: p.categories.filter((c) => current.categories.includes(c)).length,
        }))
        .sort((a, b) => b.score - a.score || +new Date(b.post.date) - +new Date(a.post.date))
    return scored.slice(0, limit).map((s) => s.post)
}

export function getCategoriesWithCounts(): Category[] {
    return categories.filter((c) => c.count > 0)
}
