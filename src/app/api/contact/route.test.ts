import {
    afterEach,
    beforeEach,
    describe,
    expect,
    mock,
    spyOn,
    test,
} from 'bun:test'

const sendEmail = mock(async () => {})
const getSiteSettings = mock(async () => ({ contact: { email: '' } }))

void mock.module('@payload-config', () => ({ default: {} }))
void mock.module('payload', () => ({ getPayload: async () => ({ sendEmail }) }))
void mock.module('@/lib/cms/cms', () => ({ getSiteSettings }))

process.env.NEXT_PUBLIC_SITE_URL = 'https://www.acwistanbul.com'

const { POST } = await import('./route')

const SITE = 'https://www.acwistanbul.com'

const stubSiteverify = (success: boolean) =>
    spyOn(globalThis, 'fetch').mockImplementation((async () =>
        Response.json({ success })) as unknown as typeof fetch)

const post = (body: string, headers: Record<string, string> = {}) =>
    new Request(`${SITE}/api/contact`, {
        body,
        headers: {
            'cf-connecting-ip': '198.51.100.2',
            'content-type': 'application/json',
            'origin': SITE,
            ...headers,
        },
        method: 'POST',
    })

const validLead = {
    businessModel: 'B2B',
    company: 'Acme',
    email: 'lead@example.com',
    goal: 'Diğer',
    name: 'Ada Lovelace',
    phone: '05551234567',
    sector: 'Retail',
    website: '',
}

afterEach(() => {
    delete process.env.TURNSTILE_SECRET
    delete process.env.FORM_TO_EMAIL
    sendEmail.mockClear()
    getSiteSettings.mockReset()
    getSiteSettings.mockImplementation(async () => ({
        contact: { email: '' },
    }))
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

    test('charges the rate limit only after Turnstile passes', async () => {
        process.env.TURNSTILE_SECRET = 'server-secret'
        const statuses: number[] = []
        for (let i = 0; i < 7; i++) {
            const res = await POST(
                post(JSON.stringify(validLead), {
                    'cf-connecting-ip': '198.51.100.20',
                })
            )
            statuses.push(res.status)
        }
        expect(statuses.every(status => status === 403)).toBe(true)
    })

    test('throttles challenge attempts per IP before calling Cloudflare', async () => {
        process.env.TURNSTILE_SECRET = 'server-secret'
        const siteverify = stubSiteverify(false)
        const statuses: number[] = []
        for (let i = 0; i < 12; i++) {
            const res = await POST(
                post(JSON.stringify({ ...validLead, turnstileToken: 'bad' }), {
                    'cf-connecting-ip': '198.51.100.25',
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
        process.env.FORM_TO_EMAIL = 'sales@example.com'
        const statuses: number[] = []
        for (let i = 0; i < 6; i++) {
            const res = await POST(
                post(JSON.stringify(validLead), {
                    'cf-connecting-ip': '198.51.100.26',
                })
            )
            statuses.push(res.status)
        }
        expect(statuses).toEqual([200, 200, 200, 200, 200, 429])
    })

    test('answers a validation failure with flat field errors only', async () => {
        const res = await POST(
            post(JSON.stringify({ ...validLead, email: 'nope' }), {
                'cf-connecting-ip': '198.51.100.21',
            })
        )
        expect(res.status).toBe(422)
        const body = (await res.json()) as Record<string, unknown>
        expect(body).toEqual({
            error: 'validation',
            fields: { email: [expect.any(String)] },
            ok: false,
        })
    })

    test('reports a missing recipient as a configuration error', async () => {
        const logged = spyOn(console, 'error').mockImplementation(() => {})
        const res = await POST(
            post(JSON.stringify(validLead), {
                'cf-connecting-ip': '198.51.100.22',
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
        getSiteSettings.mockImplementation(async () => {
            throw new Error('db down')
        })
        const res = await POST(
            post(JSON.stringify(validLead), {
                'cf-connecting-ip': '198.51.100.23',
            })
        )
        expect(res.status).toBe(502)
        expect(logged).toHaveBeenCalled()
        logged.mockRestore()
    })

    test('sends the lead to the configured recipient', async () => {
        process.env.FORM_TO_EMAIL = 'sales@example.com'
        const res = await POST(
            post(JSON.stringify(validLead), {
                'cf-connecting-ip': '198.51.100.24',
            })
        )
        expect(res.status).toBe(200)
        expect(sendEmail).toHaveBeenCalledTimes(1)
    })
})

describe('POST /api/contact outcomes', () => {
    let logged: ReturnType<typeof spyOn<Console, 'error'>>
    beforeEach(() => {
        logged = spyOn(console, 'error').mockImplementation(() => {})
    })
    afterEach(() => {
        logged.mockRestore()
    })

    test('answers a filled honeypot like a delivery, sends nothing and logs it', async () => {
        process.env.FORM_TO_EMAIL = 'sales@example.com'
        const res = await POST(
            post(JSON.stringify({ ...validLead, website: 'spam.example' }), {
                'cf-connecting-ip': '198.51.100.40',
            })
        )
        expect(res.status).toBe(200)
        expect(await res.json()).toEqual({ delivered: true, ok: true })
        expect(sendEmail).not.toHaveBeenCalled()
        expect(logged).toHaveBeenCalledWith(
            '[contact] honeypot filled, mail not sent'
        )
    })

    test('answers 502 send_failed without leaking the mail error', async () => {
        process.env.FORM_TO_EMAIL = 'sales@example.com'
        sendEmail.mockImplementationOnce(async () => {
            throw new Error('smtp auth rejected for noreply')
        })
        const res = await POST(
            post(JSON.stringify(validLead), {
                'cf-connecting-ip': '198.51.100.41',
            })
        )
        expect(res.status).toBe(502)
        expect(await res.json()).toEqual({ error: 'send_failed', ok: false })
        expect(logged).toHaveBeenCalledWith(
            '[contact] send failed',
            expect.objectContaining({
                message: 'smtp auth rejected for noreply',
            })
        )
    })

    test('tells a throttled sender when to retry and sends nothing more', async () => {
        process.env.FORM_TO_EMAIL = 'sales@example.com'
        const send = () =>
            POST(
                post(JSON.stringify(validLead), {
                    'cf-connecting-ip': '198.51.100.42',
                })
            )
        for (let i = 0; i < 5; i++) expect((await send()).status).toBe(200)
        const res = await send()
        expect(res.status).toBe(429)
        expect(Number(res.headers.get('retry-after'))).toBeGreaterThan(0)
        expect(await res.json()).toEqual({ error: 'rate_limited', ok: false })
        expect(sendEmail).toHaveBeenCalledTimes(5)
    })
})
