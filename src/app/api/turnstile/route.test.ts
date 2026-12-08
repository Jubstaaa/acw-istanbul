import { describe, expect, test } from 'bun:test'

process.env.NEXT_PUBLIC_SITE_URL = 'https://www.acwistanbul.com'
process.env.PAYLOAD_SECRET = 'test-secret'
delete process.env.TURNSTILE_SECRET

const { POST } = await import('./route')

const SITE = 'https://www.acwistanbul.com'

const post = (headers: Record<string, string> = {}) =>
    new Request(`${SITE}/api/turnstile`, {
        body: JSON.stringify({ token: 't' }),
        headers: {
            'cf-connecting-ip': '198.51.100.3',
            'content-type': 'application/json',
            'origin': SITE,
            ...headers,
        },
        method: 'POST',
    })

describe('POST /api/turnstile', () => {
    test('mints an httpOnly chat session cookie after verification', async () => {
        const res = await POST(post())
        expect(res.status).toBe(200)
        const cookie = res.headers.get('set-cookie') ?? ''
        expect(cookie).toContain('acw_chat_session=')
        expect(cookie.toLowerCase()).toContain('httponly')
    })

    test('rejects a cross-origin caller', async () => {
        const res = await POST(post({ origin: 'https://evil.example' }))
        expect(res.status).toBe(403)
    })
})
