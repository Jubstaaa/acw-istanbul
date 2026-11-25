import { describe, expect, mock, test } from 'bun:test'

import { CMS_TAGS, postTag } from '@/lib/cms-cache'

const find = mock(async () => ({ docs: [] }))
mock.module('payload', () => ({ getPayload: async () => ({ find }) }))
mock.module('@payload-config', () => ({ default: {} }))
const actualCache = await import('next/cache')
const unstableCache = mock<
    (fn: unknown, key: string[], options: { tags: string[] }) => unknown
>(fn => fn)
mock.module('next/cache', () => ({
    ...actualCache,
    unstable_cache: unstableCache,
}))

const { getPost } = await import('./blog')

describe('getPost', () => {
    test("caches under the post's own tag and the posts tag", async () => {
        unstableCache.mockClear()
        expect(await getPost('hello')).toBeUndefined()
        const tags = unstableCache.mock.calls.map(([, , o]) => o.tags)
        expect(tags).toContainEqual([CMS_TAGS.posts, postTag('hello')])
        expect(find).toHaveBeenCalledTimes(1)
    })
})
