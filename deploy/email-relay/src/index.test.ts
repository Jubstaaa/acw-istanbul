import { beforeEach, describe, expect, mock, spyOn, test } from 'bun:test'
import { timingSafeEqual } from 'node:crypto'

// Workers adds crypto.subtle.timingSafeEqual; Bun has the node:crypto one.
Object.assign(crypto.subtle, { timingSafeEqual })

interface MailerWithWrite {
    write: (data: string) => Promise<void>
}

const send = mock<(message: Record<string, unknown>) => Promise<void>>(
    async () => {}
)
const close = mock(async () => {})
const fakeMailer: {
    close: typeof close
    send: typeof send
    writer: { write: (bytes: Uint8Array) => Promise<void> }
} = { close, send, writer: { write: async () => {} } }
const connect = mock<
    (options: Record<string, unknown>) => Promise<typeof fakeMailer>
>(async () => fakeMailer)

void mock.module('worker-mailer', () => ({ WorkerMailer: { connect } }))

const { default: relay } = await import('./index')

const env = {
    FROM_EMAIL: 'noreply@example.com',
    FROM_NAME: 'ACW',
    RELAY_TOKEN: 'relay-token',
    SMTP_HOST: 'mail.example.com',
    SMTP_PASS: 'smtp-pass',
    SMTP_PORT: '587',
    SMTP_STARTTLS: 'false',
    SMTP_USER: 'noreply@example.com',
}

const message = {
    html: '<p>Hi</p>',
    replyTo: 'lead@example.com',
    subject: 'New lead',
    to: 'sales@example.com',
}

const call = (
    init: RequestInit & { path?: string; token?: null | string } = {}
) => {
    const { path = '/', token = 'relay-token', ...rest } = init
    const headers = new Headers(rest.headers)
    if (token !== null) headers.set('authorization', `Bearer ${token}`)
    return relay.fetch(
        new Request(`https://relay.example${path}`, {
            body: JSON.stringify(message),
            method: 'POST',
            ...rest,
            headers,
        }),
        env
    )
}

beforeEach(() => {
    send.mockClear()
    connect.mockClear()
    close.mockClear()
})

describe('email relay worker', () => {
    test.each([
        ['no token', null],
        ['a wrong token', 'guess'],
    ])('refuses a request with %s', async (_case, token) => {
        const res = await call({ token })
        expect(res.status).toBe(401)
        expect(await res.json()).toEqual({ error: 'unauthorized', ok: false })
        expect(connect).not.toHaveBeenCalled()
    })

    test('refuses every request when no token is configured', async () => {
        const res = await relay.fetch(
            new Request('https://relay.example/', {
                body: JSON.stringify(message),
                headers: { authorization: 'Bearer ' },
                method: 'POST',
            }),
            { ...env, RELAY_TOKEN: '' }
        )
        expect(res.status).toBe(401)
    })

    test.each(['/debug-ehlo', '/anything'])(
        'answers 404 to GET %s',
        async path => {
            const res = await call({ body: null, method: 'GET', path })
            expect(res.status).toBe(404)
            expect(connect).not.toHaveBeenCalled()
        }
    )

    test('answers 400 to a body that is not JSON', async () => {
        expect((await call({ body: '{oops' })).status).toBe(400)
    })

    test('answers 422 to a message without a recipient', async () => {
        const res = await call({
            body: JSON.stringify({ ...message, to: undefined }),
        })
        expect(res.status).toBe(422)
        expect(connect).not.toHaveBeenCalled()
    })

    test('sends the message over SMTP with the configured sender', async () => {
        const res = await call()
        expect(res.status).toBe(200)
        expect(await res.json()).toEqual({ ok: true })
        expect(connect.mock.calls[0]?.[0]).toMatchObject({
            credentials: {
                password: 'smtp-pass',
                username: 'noreply@example.com',
            },
            host: 'mail.example.com',
            port: 587,
            secure: false,
            startTls: false,
        })
        expect(send.mock.calls[0]?.[0]).toMatchObject({
            from: { email: 'noreply@example.com', name: 'ACW' },
            html: '<p>Hi</p>',
            reply: { email: 'lead@example.com' },
            subject: 'New lead',
            to: 'sales@example.com',
        })
        expect(close).toHaveBeenCalled()
    })

    test('uses STARTTLS unless it is switched off', async () => {
        await relay.fetch(
            new Request('https://relay.example/', {
                body: JSON.stringify(message),
                headers: { authorization: 'Bearer relay-token' },
                method: 'POST',
            }),
            { ...env, SMTP_STARTTLS: undefined }
        )
        expect(connect.mock.calls[0]?.[0]).toMatchObject({ startTls: true })
    })

    test('answers 502 without echoing the SMTP reply and closes the connection', async () => {
        const logged = spyOn(console, 'error').mockImplementation(() => {})
        try {
            send.mockImplementationOnce(async () => {
                throw new Error('535 auth failed for noreply@example.com')
            })
            const res = await call()
            expect(res.status).toBe(502)
            const body = await res.text()
            expect(JSON.parse(body)).toEqual({
                error: 'send_failed',
                ok: false,
            })
            expect(body).not.toContain('535')
            expect(logged).toHaveBeenCalledWith(
                'relay send failed',
                expect.objectContaining({
                    message: expect.stringContaining('535'),
                })
            )
            expect(close).toHaveBeenCalled()
        } finally {
            logged.mockRestore()
        }
    })

    test('writes a large message to the socket in 16 KB chunks', async () => {
        const written: number[] = []
        fakeMailer.writer.write = async (bytes: Uint8Array) => {
            written.push(bytes.length)
        }
        send.mockImplementationOnce(async () => {
            await (fakeMailer as unknown as MailerWithWrite).write(
                'x'.repeat(40 * 1024)
            )
        })
        expect((await call()).status).toBe(200)
        expect(written).toEqual([16 * 1024, 16 * 1024, 8 * 1024])
    })
})
