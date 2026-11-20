import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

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
    content: DefaultTypedEditorState | null
}

export interface SearchDoc {
    body: string
    excerpt: string
    slug: string
    tags: string
    title: string
    updatedAt: string
}

export interface PostsPage {
    page: number
    posts: PostMeta[]
    totalDocs: number
    totalPages: number
}

export interface CategoryPostsPage {
    page: number
    posts: PostMeta[]
    totalDocs: number
    totalPages: number
}

export interface TagCount {
    count: number
    tag: string
}

export interface PostSearchResult {
    slug: string
    text: string
    title: string
}
