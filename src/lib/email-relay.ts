import type { PayloadEmailAdapter, SendEmailOptions } from 'payload'

// DigitalOcean droplet'tan dışarıya SMTP (25/465/587) hesap seviyesinde
// engelli; mail bu yüzden HTTPS ile Cloudflare Worker'a gidip oradan
// mail.acwistanbul.com'a SMTP ile aktarılıyor (deploy/email-relay).

interface EmailRelayArgs {
    defaultFromAddress: string
    defaultFromName: string
    token: string
    url: string
}

type AddressLike = { address?: string } | string

function toEmails(value: unknown): string[] {
    const list = Array.isArray(value) ? value : [value]
    return list
        .map(item =>
            typeof item === 'string'
                ? item
                : ((item as AddressLike as { address?: string })?.address ?? '')
        )
        .filter(Boolean)
}

function toBase64(content: unknown, encoding?: string): string | null {
    if (typeof content === 'string') {
        if (encoding === 'base64') return content
        return Buffer.from(content).toString('base64')
    }
    if (Buffer.isBuffer(content)) return content.toString('base64')
    return null
}

export function emailRelayAdapter(args: EmailRelayArgs): PayloadEmailAdapter {
    return () => ({
        defaultFromAddress: args.defaultFromAddress,
        defaultFromName: args.defaultFromName,
        name: 'email-relay',
        sendEmail: async (message: SendEmailOptions) => {
            const raw: {
                content?: unknown
                encoding?: string
                filename?: string | false
            }[] = message.attachments ?? []
            const attachments = raw
                .map(a => ({
                    content: toBase64(a.content, a.encoding),
                    filename: a.filename || 'attachment',
                }))
                .filter(a => a.content)

            const replyTo = toEmails(message.replyTo)[0]
            const res = await fetch(args.url, {
                body: JSON.stringify({
                    attachments: attachments.length ? attachments : undefined,
                    html: message.html?.toString(),
                    replyTo,
                    subject: message.subject,
                    text: message.text?.toString(),
                    to: toEmails(message.to),
                }),
                headers: {
                    'Authorization': `Bearer ${args.token}`,
                    'Content-Type': 'application/json',
                },
                method: 'POST',
                // Büyük CV ekleri SMTP'ye yavaş aktarılıyor (worker,
                // sunucunun burst korumasına takılmamak için 16KB/50ms
                // parçalarla yazar; 8MB ≈ 45sn) — timeout buna göre geniş.
                signal: AbortSignal.timeout(120000),
            })
            if (!res.ok) {
                throw new Error(`email relay failed with status ${res.status}`)
            }
            return res.json()
        },
    })
}
