import {
    afterEach,
    beforeEach,
    describe,
    expect,
    mock,
    spyOn,
    test,
} from 'bun:test'

import { verifyTurnstile } from './turnstile'

const env = process.env as Record<string, string | undefined>
const saved = { node: env.NODE_ENV, secret: env.TURNSTILE_SECRET }
const realFetch = globalThis.fetch

function stubSiteverify(success: boolean) {
    const fn = mock(async () => Response.json({ success }))
    globalThis.fetch = fn as unknown as typeof fetch
    return fn
}

beforeEach(() => {
    spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
    mock.restore()
    env.NODE_ENV = saved.node
    env.TURNSTILE_SECRET = saved.secret
    globalThis.fetch = realFetch
})

describe('verifyTurnstile', () => {
    test('fails closed in production when the secret is missing', async () => {
        env.NODE_ENV = 'production'
        delete env.TURNSTILE_SECRET
        const fn = stubSiteverify(true)

        expect(await verifyTurnstile('token', '203.0.113.7')).toBe(false)
        expect(fn).not.toHaveBeenCalled()
    })

    test('refuses Cloudflare always-pass test secrets in production', async () => {
        env.NODE_ENV = 'production'
        env.TURNSTILE_SECRET = '1x0000000000000000000000000000000AA'
        const fn = stubSiteverify(true)

        expect(await verifyTurnstile('token', '203.0.113.7')).toBe(false)
        expect(fn).not.toHaveBeenCalled()
    })

    test('skips the challenge in development without a secret', async () => {
        env.NODE_ENV = 'development'
        delete env.TURNSTILE_SECRET

        expect(await verifyTurnstile(undefined, null)).toBe(true)
    })

    test('asks Cloudflare and returns its verdict', async () => {
        env.NODE_ENV = 'production'
        env.TURNSTILE_SECRET = '0x4AAAAAAArealsecretvalue'

        stubSiteverify(true)
        expect(await verifyTurnstile('token', '203.0.113.7')).toBe(true)

        stubSiteverify(false)
        expect(await verifyTurnstile('token', '203.0.113.7')).toBe(false)
    })

    test('rejects a missing token without calling Cloudflare', async () => {
        env.NODE_ENV = 'production'
        env.TURNSTILE_SECRET = '0x4AAAAAAArealsecretvalue'
        const fn = stubSiteverify(true)

        expect(await verifyTurnstile(undefined, '203.0.113.7')).toBe(false)
        expect(fn).not.toHaveBeenCalled()
    })

    test('fails closed when Cloudflare is unreachable', async () => {
        env.NODE_ENV = 'production'
        env.TURNSTILE_SECRET = '0x4AAAAAAArealsecretvalue'
        globalThis.fetch = mock(async () => {
            throw new Error('network down')
        }) as unknown as typeof fetch

        expect(await verifyTurnstile('token', '203.0.113.7')).toBe(false)
    })
})
