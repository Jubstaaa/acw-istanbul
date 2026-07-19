import type { Locale } from '@/i18n/routing'
import type { Category, PostMeta, TagCount } from '@/lib/blog'

export interface BlogIndexProps {
    activeSlug?: string
    categories: Category[]
    featured: PostMeta[]
    hrefFor?: (page: number) => string
    locale: Locale
    page: number
    posts: PostMeta[]
    recentPosts: PostMeta[]
    showBanner?: boolean
    tags: TagCount[]
    totalPages: number
    totalPosts?: number
}
