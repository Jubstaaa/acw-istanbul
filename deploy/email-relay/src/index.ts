import { WorkerMailer } from 'worker-mailer'

interface Env {
    FROM_EMAIL: string
    FROM_NAME: string
    RELAY_TOKEN: string
    SMTP_HOST: string
    SMTP_PASS: string
    SMTP_PORT: string
    // mail.acwistanbul.com'un TLS sertifikası geçersiz ve Workers TLS
    // doğrulaması kapatılamıyor; sunucuya geçerli sertifika kurulana dek
    // 'false' — kurulunca bu var'ı silip STARTTLS'e dönülecek.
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

// worker-mailer tüm MIME gövdesini tek writer.write() ile basıyor;
// mail.acwistanbul.com ~32KB üzeri tek yazmada bağlantıyı kesiyor
// ("Network connection lost"), ekli mailler bu yüzden gidemiyordu.
// Yazmayı 16KB parçalara bölüp araya küçük nefes payı koyuyoruz.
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

async function debugEhlo(env: Env): Promise<Response> {
    const { connect } = await import('cloudflare:sockets')
    const socket = connect({
        hostname: env.SMTP_HOST,
        port: Number(env.SMTP_PORT || 587),
    })
    const reader = socket.readable.getReader()
    const writer = socket.writable.getWriter()
    const decoder = new TextDecoder()
    let log = ''
    const read = async () => {
        const { value } = await reader.read()
        log += decoder.decode(value)
    }
    await read()
    await writer.write(new TextEncoder().encode('EHLO relay.test\r\n'))
    await read()
    await writer.write(new TextEncoder().encode('QUIT\r\n'))
    socket.close()
    return new Response(log)
}

const relay = {
    async fetch(request: Request, env: Env): Promise<Response> {
        const auth = request.headers.get('authorization')
        if (!env.RELAY_TOKEN || auth !== `Bearer ${env.RELAY_TOKEN}`) {
            return Response.json(
                { error: 'unauthorized', ok: false },
                { status: 401 }
            )
        }

        if (
            request.method === 'GET' &&
            new URL(request.url).pathname === '/debug-ehlo'
        ) {
            return debugEhlo(env)
        }

        if (request.method !== 'POST') {
            return Response.json(
                { error: 'method_not_allowed', ok: false },
                { status: 405 }
            )
        }

        let message: RelayMessage
        try {
            message = await request.json()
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
        try {
            const mailer = await WorkerMailer.connect({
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
            await mailer.close()
            return Response.json({ ok: true })
        } catch (error) {
            console.error('relay send failed', error)
            return Response.json(
                { detail: String(error), error: 'send_failed', ok: false },
                { status: 502 }
            )
        }
    },
}

export default relay
