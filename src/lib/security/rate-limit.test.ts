import { describe, expect, test } from 'bun:test'

import { consume, createLimiter, tooMany } from './rate-limit'

describe('rate limiting', () => {
    test('allows up to the limit, then reports when to retry', async () => {
        const limiter = createLimiter({ duration: 60, points: 2 })

        expect((await consume(limiter, 'a')).ok).toBe(true)
        expect((await consume(limiter, 'a')).ok).toBe(true)

        const blocked = await consume(limiter, 'a')
        expect(blocked.ok).toBe(false)
        expect(blocked.retryAfter).toBeGreaterThan(0)
        expect(blocked.retryAfter).toBeLessThanOrEqual(60)
    })

    test('counts each key separately', async () => {
        const limiter = createLimiter({ duration: 60, points: 1 })

        expect((await consume(limiter, 'a')).ok).toBe(true)
        expect((await consume(limiter, 'b')).ok).toBe(true)
        expect((await consume(limiter, 'a')).ok).toBe(false)
    })

    test('tooMany answers 429 with Retry-After in the shared error envelope', async () => {
        const res = tooMany(17)

        expect(res.status).toBe(429)
        expect(res.headers.get('retry-after')).toBe('17')
        expect(await res.json()).toEqual({ error: 'rate_limited', ok: false })
    })
})
