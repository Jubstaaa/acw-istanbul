import { afterEach, describe, expect, mock, spyOn, test } from 'bun:test'

const sendEmail = mock(async () => {})
const getSiteSettings = mock(async () => ({ contact: { email: '' } }))

mock.module('@payload-config', () => ({ default: {} }))
mock.module('payload', () => ({ getPayload: async () => ({ sendEmail }) }))
mock.module('@/lib/cms', () => ({ getSiteSettings }))

process.env.NEXT_PUBLIC_SITE_URL = 'https://www.acwistanbul.com'

const { POST } = await import('./route')

const SITE = 'https://www.acwistanbul.com'

const stubSiteverify = (success: boolean) =>
    spyOn(globalThis, 'fetch').mockImplementation((async () =>
        Response.json({ success })) as unknown as typeof fetch)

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

describe('POST /api/careers body cap', () => {
    test('stops reading a chunked upload without Content-Length at the cap', async () => {
        const stream = new ReadableStream<Uint8Array>({
            pull(controller) {
                controller.enqueue(new Uint8Array(1024 * 1024))
            },
        })
        const res = await POST(
            new Request(`${SITE}/api/careers`, {
                body: stream,
                duplex: 'half',
                headers: {
                    'content-type': 'multipart/form-data; boundary=x',
                    'origin': SITE,
                    'x-real-ip': '198.51.100.4',
                },
                method: 'POST',
            } as RequestInit)
        )
        expect(res.status).toBe(413)
    })
})

const application = () => {
    const form = new FormData()
    form.set('ad', 'Ada Lovelace')
    form.set('email', 'ada@example.com')
    form.set('pozisyon', 'Designer')
    form.set('telefon', '05551234567')
    return form
}

afterEach(() => {
    delete process.env.TURNSTILE_SECRET
    delete process.env.FORM_TO_EMAIL
    sendEmail.mockClear()
})

describe('POST /api/careers Turnstile gate', () => {
    test('rejects a request without a Turnstile token before reading the body', async () => {
        process.env.TURNSTILE_SECRET = 'server-secret'
        const request = new Request(`${SITE}/api/careers`, {
            body: application(),
            headers: { 'origin': SITE, 'x-real-ip': '198.51.100.30' },
            method: 'POST',
        })
        const res = await POST(request)
        expect(res.status).toBe(403)
        expect(request.bodyUsed).toBe(false)
    })

    test('charges the rate limit only after Turnstile passes', async () => {
        process.env.TURNSTILE_SECRET = 'server-secret'
        const statuses: number[] = []
        for (let i = 0; i < 5; i++) {
            const res = await POST(post({ 'x-real-ip': '198.51.100.31' }))
            statuses.push(res.status)
        }
        expect(statuses.every(status => status === 403)).toBe(true)
    })
})

describe('POST /api/careers throttling', () => {
    test('throttles challenge attempts per IP before calling Cloudflare', async () => {
        process.env.TURNSTILE_SECRET = 'server-secret'
        const siteverify = stubSiteverify(false)
        const statuses: number[] = []
        for (let i = 0; i < 12; i++) {
            const res = await POST(
                post({
                    'x-real-ip': '198.51.100.35',
                    'x-turnstile-token': 'bad',
                })
            )
            statuses.push(res.status)
        }
        expect(statuses.slice(0, 10).every(status => status === 403)).toBe(true)
        expect(statuses.slice(10)).toEqual([429, 429])
        expect(siteverify).toHaveBeenCalledTimes(10)
        siteverify.mockRestore()
    })

    test('keeps the stricter send quota once the challenge passes', async () => {
        process.env.FORM_TO_EMAIL = 'hr@example.com'
        const statuses: number[] = []
        for (let i = 0; i < 4; i++) {
            const res = await POST(
                new Request(`${SITE}/api/careers`, {
                    body: application(),
                    headers: { 'origin': SITE, 'x-real-ip': '198.51.100.36' },
                    method: 'POST',
                })
            )
            statuses.push(res.status)
        }
        expect(statuses).toEqual([200, 200, 200, 429])
    })
})

describe('POST /api/careers delivery', () => {
    test('verifies the Turnstile token sent in the header', async () => {
        process.env.TURNSTILE_SECRET = 'server-secret'
        process.env.FORM_TO_EMAIL = 'hr@example.com'
        const siteverify = stubSiteverify(true)
        const res = await POST(
            new Request(`${SITE}/api/careers`, {
                body: application(),
                headers: {
                    'origin': SITE,
                    'x-real-ip': '198.51.100.34',
                    'x-turnstile-token': 'widget-token',
                },
                method: 'POST',
            })
        )
        expect(res.status).toBe(200)
        expect(String(siteverify.mock.calls[0]?.[1]?.body)).toContain(
            'response=widget-token'
        )
        expect(sendEmail).toHaveBeenCalledTimes(1)
        siteverify.mockRestore()
    })

    test('reports a missing recipient as a configuration error', async () => {
        const logged = spyOn(console, 'error').mockImplementation(() => {})
        const res = await POST(
            new Request(`${SITE}/api/careers`, {
                body: application(),
                headers: { 'origin': SITE, 'x-real-ip': '198.51.100.32' },
                method: 'POST',
            })
        )
        expect(res.status).toBe(500)
        expect(await res.json()).toEqual({
            error: 'not_configured',
            ok: false,
        })
        expect(sendEmail).not.toHaveBeenCalled()
        expect(String(logged.mock.calls[0]?.[0])).toContain('no recipient')
        logged.mockRestore()
    })

    test('logs and answers when the settings read fails', async () => {
        const logged = spyOn(console, 'error').mockImplementation(() => {})
        getSiteSettings.mockImplementationOnce(async () => {
            throw new Error('db down')
        })
        const res = await POST(
            new Request(`${SITE}/api/careers`, {
                body: application(),
                headers: { 'origin': SITE, 'x-real-ip': '198.51.100.33' },
                method: 'POST',
            })
        )
        expect(res.status).toBe(502)
        expect(logged).toHaveBeenCalled()
        logged.mockRestore()
    })
})
