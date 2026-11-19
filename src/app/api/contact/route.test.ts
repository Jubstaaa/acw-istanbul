import { describe, expect, mock, test } from 'bun:test'

mock.module('@payload-config', () => ({ default: {} }))
mock.module('payload', () => ({ getPayload: mock() }))
mock.module('@/lib/cms', () => ({ getSiteSettings: mock() }))

process.env.NEXT_PUBLIC_SITE_URL = 'https://www.acwistanbul.com'

const { POST } = await import('./route')

const SITE = 'https://www.acwistanbul.com'

const post = (body: string, headers: Record<string, string> = {}) =>
    new Request(`${SITE}/api/contact`, {
        body,
        headers: {
            'content-type': 'application/json',
            'origin': SITE,
            'x-real-ip': '198.51.100.2',
            ...headers,
        },
        method: 'POST',
    })

describe('POST /api/contact', () => {
    test('rejects a cross-origin caller', async () => {
        const res = await POST(post('{}', { origin: 'https://evil.example' }))
        expect(res.status).toBe(403)
    })

    test('refuses an oversized body', async () => {
        const res = await POST(post(JSON.stringify({ x: 'y'.repeat(40_000) })))
        expect(res.status).toBe(413)
    })
})
