import type { PayloadEmailAdapter, SendEmailOptions } from 'payload'

interface AddressLike {
    address?: unknown
}

interface EmailRelayArgs {
    defaultFromAddress: string
    defaultFromName: string
    token: string
    url: string
}

export function emailRelayAdapter(args: EmailRelayArgs): PayloadEmailAdapter {
    return () => ({
        defaultFromAddress: args.defaultFromAddress,
        defaultFromName: args.defaultFromName,
        name: 'email-relay',
        sendEmail: async (message: SendEmailOptions) => {
            const raw = (message.attachments ?? []) as {
                content?: unknown
                encoding?: string
                filename?: false | string
            }[]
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
                    html: asText(message.html),
                    replyTo,
                    subject: message.subject,
                    text: asText(message.text),
                    to: toEmails(message.to),
                }),
                headers: {
                    'Authorization': `Bearer ${args.token}`,
                    'Content-Type': 'application/json',
                },
                method: 'POST',

                signal: AbortSignal.timeout(120000),
            })
            if (!res.ok) {
                throw new Error(`email relay failed with status ${res.status}`)
            }
            return res.json() as Promise<unknown>
        },
    })
}

function asText(value: unknown): string | undefined {
    if (typeof value === 'string') return value
    if (Buffer.isBuffer(value)) return value.toString('utf8')

    return undefined
}

function toBase64(content: unknown, encoding?: string): null | string {
    if (typeof content === 'string') {
        if (encoding === 'base64') return content
        return Buffer.from(content).toString('base64')
    }
    if (Buffer.isBuffer(content)) return content.toString('base64')
    return null
}

function toEmails(value: unknown): string[] {
    const list: unknown[] = Array.isArray(value) ? value : [value]

    return list
        .map(item => {
            if (typeof item === 'string') return item
            const address = (item as AddressLike | null | undefined)?.address

            return typeof address === 'string' ? address : ''
        })
        .filter(Boolean)
}
