import { afterEach, describe, expect, test } from 'bun:test'

import { sameOrigin } from './same-origin'

const env = process.env as Record<string, string | undefined>
const saved = { node: env.NODE_ENV, site: env.NEXT_PUBLIC_SITE_URL }

const req = (headers: Record<string, string>) =>
    new Request('https://www.acwistanbul.com/api/x', {
        headers,
        method: 'POST',
    })

afterEach(() => {
    env.NODE_ENV = saved.node
    env.NEXT_PUBLIC_SITE_URL = saved.site
})

describe('sameOrigin', () => {
    test('accepts the site origin', () => {
        env.NEXT_PUBLIC_SITE_URL = 'https://www.acwistanbul.com'
        expect(sameOrigin(req({ origin: 'https://www.acwistanbul.com' }))).toBe(
            true
        )
    })

    test('rejects another origin and a missing Origin', () => {
        env.NEXT_PUBLIC_SITE_URL = 'https://www.acwistanbul.com'
        expect(sameOrigin(req({ origin: 'https://evil.example' }))).toBe(false)
        expect(sameOrigin(req({}))).toBe(false)
    })

    test('allows localhost only in development', () => {
        env.NEXT_PUBLIC_SITE_URL = 'https://www.acwistanbul.com'
        env.NODE_ENV = 'production'
        expect(sameOrigin(req({ origin: 'http://localhost:3000' }))).toBe(false)

        env.NODE_ENV = 'development'
        expect(sameOrigin(req({ origin: 'http://localhost:3000' }))).toBe(true)
    })
})
