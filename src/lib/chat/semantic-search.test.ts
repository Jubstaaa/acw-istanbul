import { beforeEach, describe, expect, mock, test } from 'bun:test'

interface SearchDoc {
    body: string
    excerpt: string
    slug: string
    title: string
    updatedAt: string
}

const doc = (
    slug: string,
    body = `${slug} body`,
    updatedAt = '2026-01-01T00:00:00.000Z'
): SearchDoc => ({
    body,
    excerpt: '',
    slug,
    title: slug.toUpperCase(),
    updatedAt,
})

const DOC_VECTORS: Record<string, number[]> = {
    seo: [1, 0],
    social: [0, 1],
    web: [0.7, 0.7],
}
let docs: SearchDoc[] = []
let queryVector = [1, 0.1]

const embedMany = mock(async ({ values }: { values: string[] }) => ({
    embeddings: values.map(value => {
        const slug = value.split('\n')[0]!.toLowerCase()
        return DOC_VECTORS[slug] ?? [0, 0]
    }),
}))
const embed = mock(async () => ({ embedding: queryVector }))
const searchPosts = mock(async (q: string, limit: number) => [
    { slug: `keyword:${q}:${limit}`, text: '', title: '' },
])

const actualAi = await import('ai')
void mock.module('ai', () => ({ ...actualAi, embed, embedMany }))
void mock.module('@/lib/blog/blog', () => ({
    getSearchDocs: async () => docs,
    searchPosts,
}))

const { retrieveRelevantPosts, warmDocVectors } =
    await import('./semantic-search')

const slugs = (hits: { slug: string }[]) => hits.map(hit => hit.slug)

beforeEach(() => {
    docs = [doc('seo'), doc('social'), doc('web')]
    queryVector = [1, 0.1]
    embed.mockClear()
    embedMany.mockClear()
    searchPosts.mockClear()
})

describe('retrieveRelevantPosts', () => {
    test('ranks posts by cosine similarity to the question', async () => {
        expect(slugs(await retrieveRelevantPosts('seo help', 3))).toEqual([
            'seo',
            'web',
            'social',
        ])
        queryVector = [0, 1]
        expect(slugs(await retrieveRelevantPosts('social media', 2))).toEqual([
            'social',
            'web',
        ])
        expect(searchPosts).not.toHaveBeenCalled()
    })

    test('returns the post body trimmed for the prompt', async () => {
        docs = [doc('seo', 'x'.repeat(5000))]
        const [hit] = await retrieveRelevantPosts('seo', 1)
        expect(hit).toEqual({
            slug: 'seo',
            text: 'x'.repeat(1800),
            title: 'SEO',
        })
    })

    test('embeds the posts once and reuses them until a post changes', async () => {
        docs = [doc('seo', 'first'), doc('web', 'first')]
        await warmDocVectors()
        await retrieveRelevantPosts('a', 1)
        expect(embedMany).toHaveBeenCalledTimes(1)

        docs = [
            doc('seo', 'edited body', '2026-02-01T00:00:00.000Z'),
            doc('web', 'first'),
        ]
        await retrieveRelevantPosts('a', 1)
        expect(embedMany).toHaveBeenCalledTimes(2)
    })

    test('shares one embedding run between concurrent requests', async () => {
        docs = [
            doc('seo', 'herd', '2026-03-01T00:00:00.000Z'),
            doc('web', 'herd', '2026-03-01T00:00:00.000Z'),
        ]
        await Promise.all([
            retrieveRelevantPosts('a', 1),
            retrieveRelevantPosts('b', 1),
            retrieveRelevantPosts('c', 1),
        ])
        expect(embedMany).toHaveBeenCalledTimes(1)
    })

    test('falls back instead of caching an empty vector from a short response', async () => {
        docs = [
            doc('seo', 'short', '2026-04-01T00:00:00.000Z'),
            doc('web', 'short', '2026-04-01T00:00:00.000Z'),
        ]
        embedMany.mockImplementationOnce(async () => ({
            embeddings: [[1, 0]],
        }))
        expect(slugs(await retrieveRelevantPosts('seo', 2))).toEqual([
            'keyword:seo:2',
        ])
        expect(slugs(await retrieveRelevantPosts('seo', 2))).toEqual([
            'seo',
            'web',
        ])
    })

    test('ignores an empty question', async () => {
        expect(await retrieveRelevantPosts('   ')).toEqual([])
        expect(embed).not.toHaveBeenCalled()
        expect(searchPosts).not.toHaveBeenCalled()
    })

    test('falls back to keyword search when the embedding call fails', async () => {
        embed.mockImplementationOnce(async () => {
            throw new Error('inference down')
        })
        expect(slugs(await retrieveRelevantPosts(' seo ', 2))).toEqual([
            'keyword:seo:2',
        ])
    })

    test('falls back to keyword search when there is nothing to embed', async () => {
        docs = []
        expect(slugs(await retrieveRelevantPosts('seo'))).toEqual([
            'keyword:seo:3',
        ])
        expect(embedMany).not.toHaveBeenCalled()
    })
})
