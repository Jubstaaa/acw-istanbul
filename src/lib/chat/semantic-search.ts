import { embed, embedMany } from 'ai'

import { getSearchDocs, searchPosts } from '@/lib/blog/blog'
import type { PostSearchResult } from '@/lib/blog/blog.types'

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

let cache: VectorCache | null = null

async function getDocVectors(): Promise<DocVector[]> {
    const docs = await getSearchDocs()
    if (!docs.length) return []

    const signature = docs.map(d => `${d.slug}:${d.body.length}`).join('|')
    if (cache?.signature === signature) return cache.vectors

    const { embeddings } = await embedMany({
        model: doInference.textEmbeddingModel(EMBEDDING_MODEL),
        values: docs.map(d =>
            `${d.title}\n${d.excerpt}\n${d.body}`.slice(0, MAX_EMBED_CHARS)
        ),
    })

    const vectors = docs.map((d, i) => ({
        body: d.body,
        slug: d.slug,
        title: d.title,
        vector: embeddings[i],
    }))

    cache = { signature, vectors }
    return vectors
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
        dot += a[i] * b[i]
        na += a[i] * a[i]
        nb += b[i] * b[i]
    }
    return na && nb ? dot / (Math.sqrt(na) * Math.sqrt(nb)) : 0
}

async function semanticSearch(
    query: string,
    limit: number
): Promise<PostSearchResult[]> {
    const docs = await getDocVectors()
    if (!docs.length) return []

    const { embedding } = await embed({
        model: doInference.textEmbeddingModel(EMBEDDING_MODEL),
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
