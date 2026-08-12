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

export default {
    async fetch(request: Request, env: Env): Promise<Response> {
        if (request.method !== 'POST') {
            return Response.json(
                { error: 'method_not_allowed', ok: false },
                { status: 405 }
            )
        }

        const auth = request.headers.get('authorization')
        if (!env.RELAY_TOKEN || auth !== `Bearer ${env.RELAY_TOKEN}`) {
            return Response.json(
                { error: 'unauthorized', ok: false },
                { status: 401 }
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
