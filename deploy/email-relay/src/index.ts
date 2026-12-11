import { WorkerMailer } from 'worker-mailer'

interface Env {
    FROM_EMAIL: string
    FROM_NAME: string
    RELAY_TOKEN: string
    SMTP_HOST: string
    SMTP_PASS: string
    SMTP_PORT: string

    SMTP_STARTTLS?: string
    SMTP_USER: string
}

interface RelayAttachment {
    content: string
    filename: string
    mimeType?: string
}

interface RelayMessage {
    attachments?: RelayAttachment[]
    html?: string
    replyTo?: string
    subject: string
    text?: string
    to: string | string[]
}

const WRITE_CHUNK = 16 * 1024

function patchChunkedWrite(mailer: WorkerMailer) {
    const m = mailer as unknown as {
        write: (data: string) => Promise<void>
        writer: { write: (bytes: Uint8Array) => Promise<void> }
    }
    m.write = async (data: string) => {
        const bytes = new TextEncoder().encode(data)
        for (let i = 0; i < bytes.length; i += WRITE_CHUNK) {
            await m.writer.write(bytes.subarray(i, i + WRITE_CHUNK))
            if (bytes.length > WRITE_CHUNK) {
                await new Promise(resolve => setTimeout(resolve, 50))
            }
        }
    }
}

const encoder = new TextEncoder()

function isAuthorized(header: null | string, token: string): boolean {
    if (!token || !header) return false
    const given = encoder.encode(header)
    const expected = encoder.encode(`Bearer ${token}`)
    // timingSafeEqual needs equal lengths; the length itself is not secret.
    return (
        given.byteLength === expected.byteLength &&
        crypto.subtle.timingSafeEqual(given, expected)
    )
}

const relay = {
    async fetch(request: Request, env: Env): Promise<Response> {
        if (
            !isAuthorized(request.headers.get('authorization'), env.RELAY_TOKEN)
        ) {
            return Response.json(
                { error: 'unauthorized', ok: false },
                { status: 401 }
            )
        }

        if (request.method !== 'POST') {
            return Response.json(
                { error: 'not_found', ok: false },
                { status: 404 }
            )
        }

        let message: RelayMessage
        try {
            const payload: unknown = await request.json()
            message = payload as RelayMessage
        } catch {
            return Response.json(
                { error: 'invalid_json', ok: false },
                { status: 400 }
            )
        }

        if (
            !message.to ||
            !message.subject ||
            !(message.html || message.text)
        ) {
            return Response.json(
                { error: 'validation', ok: false },
                { status: 422 }
            )
        }

        const port = Number(env.SMTP_PORT || 587)
        let mailer: undefined | WorkerMailer
        try {
            mailer = await WorkerMailer.connect({
                authType: ['plain', 'login'],
                credentials: {
                    password: env.SMTP_PASS,
                    username: env.SMTP_USER,
                },
                host: env.SMTP_HOST,
                port,
                secure: port === 465,
                startTls: env.SMTP_STARTTLS !== 'false' && port !== 465,
            })
            patchChunkedWrite(mailer)
            await mailer.send({
                attachments: message.attachments,
                from: { email: env.FROM_EMAIL, name: env.FROM_NAME },
                html: message.html,
                reply: message.replyTo ? { email: message.replyTo } : undefined,
                subject: message.subject,
                text: message.text,
                to: message.to,
            })
            return Response.json({ ok: true })
        } catch (error) {
            console.error('relay send failed', error)
            return Response.json(
                { error: 'send_failed', ok: false },
                { status: 502 }
            )
        } finally {
            await mailer?.close().catch((error: unknown) => {
                console.error('relay close failed', error)
            })
        }
    },
}

export default relay
