import { embed, embedMany } from 'ai'

import type { PostSearchResult } from '@/lib/blog/blog.types'

import { getSearchDocs, searchPosts } from '@/lib/blog/blog'

import { doInference } from './do-inference'

const EMBEDDING_MODEL = 'bge-m3'
const MAX_EMBED_CHARS = 2000
const TEXT_SLICE = 1800

interface DocVector {
    body: string
    slug: string
    title: string
    vector: number[]
}

interface VectorCache {
    signature: string
    vectors: DocVector[]
}

let cache: null | VectorCache = null

export async function retrieveRelevantPosts(
    query: string,
    limit = 3
): Promise<PostSearchResult[]> {
    const q = query.trim()
    if (!q) return []

    try {
        const hits = await semanticSearch(q, limit)
        if (hits.length) return hits
    } catch {}

    return searchPosts(q, limit)
}

export async function warmDocVectors(): Promise<void> {
    try {
        await getDocVectors()
    } catch {}
}

function cosine(a: number[], b: number[]): number {
    let dot = 0
    let na = 0
    let nb = 0
    for (let i = 0; i < a.length; i++) {
        const x = a[i] ?? 0
        const y = b[i] ?? 0
        dot += x * y
        na += x * x
        nb += y * y
    }
    return na && nb ? dot / (Math.sqrt(na) * Math.sqrt(nb)) : 0
}

async function getDocVectors(): Promise<DocVector[]> {
    const docs = await getSearchDocs()
    if (!docs.length) return []

    const signature = docs.map(d => `${d.slug}:${d.body.length}`).join('|')
    if (cache?.signature === signature) return cache.vectors

    const { embeddings } = await embedMany({
        model: doInference.embeddingModel(EMBEDDING_MODEL),
        values: docs.map(d =>
            `${d.title}\n${d.excerpt}\n${d.body}`.slice(0, MAX_EMBED_CHARS)
        ),
    })

    const vectors = docs.map((d, i) => ({
        body: d.body,
        slug: d.slug,
        title: d.title,
        vector: embeddings[i] ?? [],
    }))

    cache = { signature, vectors }
    return vectors
}

async function semanticSearch(
    query: string,
    limit: number
): Promise<PostSearchResult[]> {
    const docs = await getDocVectors()
    if (!docs.length) return []

    const { embedding } = await embed({
        model: doInference.embeddingModel(EMBEDDING_MODEL),
        value: query,
    })

    return docs
        .map(d => ({ d, score: cosine(embedding, d.vector) }))
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map(({ d }) => ({
            slug: d.slug,
            text: d.body.slice(0, TEXT_SLICE),
            title: d.title,
        }))
}
