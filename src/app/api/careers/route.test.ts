import { describe, expect, mock, test } from 'bun:test'

mock.module('@payload-config', () => ({ default: {} }))
mock.module('payload', () => ({ getPayload: mock() }))
mock.module('@/lib/cms', () => ({ getSiteSettings: mock() }))

process.env.NEXT_PUBLIC_SITE_URL = 'https://www.acwistanbul.com'

const { POST } = await import('./route')

const SITE = 'https://www.acwistanbul.com'

const post = (headers: Record<string, string>) =>
    new Request(`${SITE}/api/careers`, {
        body: new FormData(),
        headers: { 'origin': SITE, 'x-real-ip': '198.51.100.1', ...headers },
        method: 'POST',
    })

describe('POST /api/careers', () => {
    test('rejects a cross-origin caller', async () => {
        const res = await POST(post({ origin: 'https://evil.example' }))
        expect(res.status).toBe(403)
    })

    test('refuses a body over the upload cap before buffering it', async () => {
        const res = await POST(
            post({ 'content-length': String(25 * 1024 * 1024) })
        )
        expect(res.status).toBe(413)
    })
})
