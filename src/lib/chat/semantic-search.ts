import { cosineSimilarity, embed, embedMany } from 'ai'

import type { PostSearchResult } from '@/lib/blog/blog.types'

import { getSearchDocs, searchPosts } from '@/lib/blog/blog'

import { doInference } from './do-inference'
import { createFailureLog } from './failure-log'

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
let inflight: null | { promise: Promise<DocVector[]>; signature: string } = null

const reportEmbeddingFailure = createFailureLog(
    'chat: embedding search failed, falling back to keyword search'
)

export async function retrieveRelevantPosts(
    query: string,
    limit = 3
): Promise<PostSearchResult[]> {
    const q = query.trim()
    if (!q) return []

    try {
        const hits = await semanticSearch(q, limit)
        if (hits.length) return hits
    } catch (error) {
        reportEmbeddingFailure(error)
    }

    return searchPosts(q, limit)
}

export async function warmDocVectors(): Promise<void> {
    try {
        await getDocVectors()
    } catch (error) {
        reportEmbeddingFailure(error)
    }
}

async function buildVectors(
    docs: Awaited<ReturnType<typeof getSearchDocs>>,
    signature: string
): Promise<DocVector[]> {
    const { embeddings } = await embedMany({
        model: doInference.embeddingModel(EMBEDDING_MODEL),
        values: docs.map(d =>
            `${d.title}\n${d.excerpt}\n${d.body}`.slice(0, MAX_EMBED_CHARS)
        ),
    })

    const dimension = embeddings[0]?.length ?? 0
    if (
        embeddings.length !== docs.length ||
        dimension === 0 ||
        embeddings.some(e => e.length !== dimension)
    ) {
        throw new Error('chat: embedding response does not match the posts')
    }

    const vectors = docs.map((d, i) => ({
        body: d.body,
        slug: d.slug,
        title: d.title,
        vector: embeddings[i] ?? [],
    }))

    cache = { signature, vectors }
    return vectors
}

async function getDocVectors(): Promise<DocVector[]> {
    const docs = await getSearchDocs()
    if (!docs.length) return []

    const signature = docs.map(d => `${d.slug}:${d.updatedAt}`).join('|')
    if (cache?.signature === signature) return cache.vectors

    if (inflight?.signature === signature) return inflight.promise

    const promise = buildVectors(docs, signature)
    const entry = { promise, signature }
    inflight = entry
    try {
        return await promise
    } finally {
        if (inflight === entry) inflight = null
    }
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
        .map(d => ({ d, score: cosineSimilarity(embedding, d.vector) }))
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map(({ d }) => ({
            slug: d.slug,
            text: d.body.slice(0, TEXT_SLICE),
            title: d.title,
        }))
}
