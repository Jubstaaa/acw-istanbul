import { afterEach, describe, expect, mock, spyOn, test } from 'bun:test'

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

const post = (headers: Record<string, string>) =>
    new Request(`${SITE}/api/careers`, {
        body: new FormData(),
        headers: {
            'cf-connecting-ip': '198.51.100.1',
            'origin': SITE,
            ...headers,
        },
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
                    'cf-connecting-ip': '198.51.100.4',
                    'content-type': 'multipart/form-data; boundary=x',
                    'origin': SITE,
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
            headers: { 'cf-connecting-ip': '198.51.100.30', 'origin': SITE },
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
            const res = await POST(
                post({ 'cf-connecting-ip': '198.51.100.31' })
            )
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
                    'cf-connecting-ip': '198.51.100.35',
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
                    headers: {
                        'cf-connecting-ip': '198.51.100.36',
                        'origin': SITE,
                    },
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
                    'cf-connecting-ip': '198.51.100.34',
                    'origin': SITE,
                    'x-turnstile-token': 'widget-token',
                },
                method: 'POST',
            })
        )
        expect(res.status).toBe(200)
        expect(
            (siteverify.mock.calls[0]?.[1]?.body as URLSearchParams).toString()
        ).toContain('response=widget-token')
        expect(sendEmail).toHaveBeenCalledTimes(1)
        siteverify.mockRestore()
    })

    test('reports a missing recipient as a configuration error', async () => {
        const logged = spyOn(console, 'error').mockImplementation(() => {})
        const res = await POST(
            new Request(`${SITE}/api/careers`, {
                body: application(),
                headers: {
                    'cf-connecting-ip': '198.51.100.32',
                    'origin': SITE,
                },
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
                headers: {
                    'cf-connecting-ip': '198.51.100.33',
                    'origin': SITE,
                },
                method: 'POST',
            })
        )
        expect(res.status).toBe(502)
        expect(logged).toHaveBeenCalled()
        logged.mockRestore()
    })
})

describe('POST /api/careers application handling', () => {
    let lastIp = 40
    const submit = (form: FormData, init: RequestInit = {}) =>
        POST(
            new Request(`${SITE}/api/careers`, {
                body: form,
                method: 'POST',
                ...init,
                headers: {
                    'cf-connecting-ip': `198.51.100.${lastIp++}`,
                    'origin': SITE,
                    ...(init.headers as Record<string, string> | undefined),
                },
            })
        )
    const withCv = (file: File) => {
        const form = application()
        form.set('cv', file)
        return form
    }

    test('answers 400 to a body that is not valid multipart', async () => {
        process.env.FORM_TO_EMAIL = 'hr@example.com'
        const res = await POST(
            new Request(`${SITE}/api/careers`, {
                body: 'not multipart',
                headers: {
                    'cf-connecting-ip': '198.51.100.60',
                    'content-type': 'multipart/form-data; boundary=x',
                    'origin': SITE,
                },
                method: 'POST',
            })
        )
        expect(res.status).toBe(400)
        expect(await res.json()).toEqual({ error: 'invalid_form', ok: false })
        expect(sendEmail).not.toHaveBeenCalled()
    })

    test('answers 422 to an invalid field without sending mail', async () => {
        process.env.FORM_TO_EMAIL = 'hr@example.com'
        const form = application()
        form.set('email', 'not-an-email')
        const res = await submit(form)
        expect(res.status).toBe(422)
        expect(await res.json()).toEqual({ error: 'validation', ok: false })
        expect(sendEmail).not.toHaveBeenCalled()
    })

    test('refuses a single attachment over the per-file cap with 413', async () => {
        process.env.FORM_TO_EMAIL = 'hr@example.com'
        const big = new File([new Uint8Array(8 * 1024 * 1024 + 1)], 'cv.pdf', {
            type: 'application/pdf',
        })
        const res = await submit(withCv(big))
        expect(res.status).toBe(413)
        expect(await res.json()).toEqual({
            error: 'file_too_large',
            ok: false,
        })
        expect(sendEmail).not.toHaveBeenCalled()
    })

    test('refuses an executable extension with 415', async () => {
        process.env.FORM_TO_EMAIL = 'hr@example.com'
        const res = await submit(
            withCv(new File(['x'], 'cv.exe', { type: 'application/pdf' }))
        )
        expect(res.status).toBe(415)
        expect(await res.json()).toEqual({
            error: 'unsupported_file_type',
            ok: false,
        })
        expect(sendEmail).not.toHaveBeenCalled()
    })

    test('refuses a file whose bytes do not match its extension with 415', async () => {
        process.env.FORM_TO_EMAIL = 'hr@example.com'
        const res = await submit(
            withCv(
                new File(['MZ\x90\x00'], 'cv.pdf', { type: 'application/pdf' })
            )
        )
        expect(res.status).toBe(415)
        expect(await res.json()).toEqual({
            error: 'unsupported_file_type',
            ok: false,
        })
        expect(sendEmail).not.toHaveBeenCalled()
    })

    test('relays the CV as a base64 attachment under a sanitised name', async () => {
        process.env.FORM_TO_EMAIL = 'hr@example.com'
        const cv = new File(['%PDF-1.4'], '../../tmp/Ada CV.pdf', {
            type: 'application/pdf',
        })
        const res = await submit(withCv(cv))
        expect(res.status).toBe(200)
        expect(await res.json()).toEqual({ delivered: true, ok: true })
        const [message] = sendEmail.mock.calls[0] as unknown as [
            Record<string, unknown>,
        ]
        expect(message).toMatchObject({
            attachments: [
                {
                    content: Buffer.from('%PDF-1.4').toString('base64'),
                    encoding: 'base64',
                    filename: 'Ada CV.pdf',
                },
            ],
            replyTo: 'ada@example.com',
            to: 'hr@example.com',
        })
    })

    test('answers 502 send_failed without leaking the mail error', async () => {
        process.env.FORM_TO_EMAIL = 'hr@example.com'
        const logged = spyOn(console, 'error').mockImplementation(() => {})
        try {
            sendEmail.mockImplementationOnce(async () => {
                throw new Error('smtp auth rejected for noreply')
            })
            const res = await submit(application())
            expect(res.status).toBe(502)
            expect(await res.json()).toEqual({
                error: 'send_failed',
                ok: false,
            })
            expect(logged).toHaveBeenCalledWith(
                '[careers] send failed',
                expect.objectContaining({
                    message: 'smtp auth rejected for noreply',
                })
            )
        } finally {
            logged.mockRestore()
        }
    })

    test('tells a throttled sender when to retry and sends nothing more', async () => {
        process.env.FORM_TO_EMAIL = 'hr@example.com'
        const send = () =>
            submit(application(), {
                headers: { 'cf-connecting-ip': '198.51.100.61' },
            })
        for (let i = 0; i < 3; i++) expect((await send()).status).toBe(200)
        const res = await send()
        expect(res.status).toBe(429)
        expect(Number(res.headers.get('retry-after'))).toBeGreaterThan(0)
        expect(await res.json()).toEqual({ error: 'rate_limited', ok: false })
        expect(sendEmail).toHaveBeenCalledTimes(3)
    })
})
