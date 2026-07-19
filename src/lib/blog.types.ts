import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

export interface MediaDoc {
    url?: string | null
}

export interface CategoryDoc {
    description?: string | null
    name: string
    slug: string
}

export interface PostDoc {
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

export interface PostsPage {
    page: number
    posts: PostMeta[]
    totalDocs: number
    totalPages: number
}

export interface SearchIndexEntry extends PostMeta {
    body: string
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
