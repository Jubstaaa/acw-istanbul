import { unstable_cache } from 'next/cache'

import { gateway } from '@ai-sdk/gateway'
import { embed, embedMany } from 'ai'

import { getSearchDocs, searchPosts } from './blog'
import { POSTS_TAG } from './blog-cache'
import type { PostSearchResult } from './blog.types'

const EMBEDDING_MODEL = 'google/text-multilingual-embedding-002'
const MAX_EMBED_CHARS = 2000
const TEXT_SLICE = 1800

interface DocVector {
    body: string
    slug: string
    title: string
    vector: number[]
}

const getDocVectors = unstable_cache(
    async (): Promise<DocVector[]> => {
        const docs = await getSearchDocs()
        if (!docs.length) return []

        const { embeddings } = await embedMany({
            model: gateway.textEmbeddingModel(EMBEDDING_MODEL),
            values: docs.map(d =>
                `${d.title}\n${d.excerpt}\n${d.body}`.slice(0, MAX_EMBED_CHARS)
            ),
        })

        return docs.map((d, i) => ({
            body: d.body,
            slug: d.slug,
            title: d.title,
            vector: embeddings[i],
        }))
    },
    ['blog-doc-embeddings'],
    { tags: [POSTS_TAG] }
)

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
        model: gateway.textEmbeddingModel(EMBEDDING_MODEL),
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
