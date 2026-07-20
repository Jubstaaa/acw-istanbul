import type { Category, PostMeta, TagCount } from '@/lib/blog'

export interface BlogSidebarProps {
    activeSlug?: string
    categories: Category[]
    recentPosts: PostMeta[]
    tags: TagCount[]
    totalPosts?: number
}
