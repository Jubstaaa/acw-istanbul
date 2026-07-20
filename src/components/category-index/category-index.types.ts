import type { Category, PostMeta, TagCount } from '@/lib/blog'

export interface CategoryIndexProps {
    basePath?: string
    categories: Category[]
    page: number
    posts: PostMeta[]
    recentPosts: PostMeta[]
    slug: string
    tags: TagCount[]
    totalPages: number
    totalPosts?: number
}
