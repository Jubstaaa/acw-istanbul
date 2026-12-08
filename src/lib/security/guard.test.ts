import { describe, expect, test } from 'bun:test'

import { consumeOrReject, forbidden, guardRequest } from './guard'
import { createLimiter } from './rate-limit'

const SITE = 'https://www.acwistanbul.com'
process.env.NEXT_PUBLIC_SITE_URL = SITE

const req = (headers: Record<string, string> = { origin: SITE }) =>
    new Request(`${SITE}/api/x`, { headers, method: 'POST' })

describe('forbidden', () => {
    test('answers 403 with the default or a custom body', async () => {
        const res = forbidden()
        expect(res.status).toBe(403)
        expect(await res.json()).toEqual({ error: 'forbidden', ok: false })
        expect(await forbidden({ error: 'forbidden' }).json()).toEqual({
            error: 'forbidden',
        })
    })
})

describe('consumeOrReject', () => {
    test('passes until the limiter is empty, then answers 429', async () => {
        const limiter = createLimiter({ duration: 60, points: 1 })
        expect(await consumeOrReject(limiter, 'k')).toBeNull()
        const res = await consumeOrReject(limiter, 'k')
        expect(res?.status).toBe(429)
        expect(res?.headers.get('Retry-After')).toBeTruthy()
    })
})

describe('guardRequest', () => {
    test('rejects a foreign origin with 403', async () => {
        const result = await guardRequest(
            req({ origin: 'https://evil.example' })
        )
        expect(result.ok).toBe(false)
        if (!result.ok) expect(result.response.status).toBe(403)
    })

    test('runs the precheck after the origin check', async () => {
        const result = await guardRequest(req(), {
            precheck: () => Response.json({}, { status: 418 }),
        })
        expect(!result.ok && result.response.status).toBe(418)
    })

    test('returns the ip and falls back to unknown as limiter key', async () => {
        const known = await guardRequest(
            req({ 'cf-connecting-ip': '198.51.100.9', 'origin': SITE })
        )
        expect(known).toEqual({
            ip: '198.51.100.9',
            key: '198.51.100.9',
            ok: true,
        })
        const unknown = await guardRequest(req())
        expect(unknown).toEqual({ ip: null, key: 'unknown', ok: true })
    })

    test('consumes every limiter and stops at the first exhausted one', async () => {
        const first = createLimiter({ duration: 60, points: 1 })
        const second = createLimiter({ duration: 60, points: 5 })
        const options = { limiters: [first, second] }
        expect((await guardRequest(req(), options)).ok).toBe(true)
        const result = await guardRequest(req(), options)
        expect(!result.ok && result.response.status).toBe(429)
    })
})
