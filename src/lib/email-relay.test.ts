import type { Payload } from 'payload'

import { afterEach, describe, expect, spyOn, test } from 'bun:test'

import { emailRelayAdapter } from './email-relay'

const relay = emailRelayAdapter({
    defaultFromAddress: 'noreply@example.com',
    defaultFromName: 'ACW',
    token: 'relay-token',
    url: 'https://relay.example/send',
})({ payload: {} as Payload })

let fetchSpy: ReturnType<typeof spyOn<typeof globalThis, 'fetch'>> | undefined

const stubRelay = (answer: () => Promise<Response>) => {
    fetchSpy = spyOn(globalThis, 'fetch').mockImplementation(
        answer as unknown as typeof fetch
    )
    return fetchSpy
}

const sentBody = () =>
    JSON.parse(fetchSpy?.mock.calls[0]?.[1]?.body as string) as Record<
        string,
        unknown
    >

afterEach(() => fetchSpy?.mockRestore())

describe('emailRelayAdapter', () => {
    test('posts a bearer-authenticated JSON message to the relay', async () => {
        const relayFetch = stubRelay(async () => Response.json({ ok: true }))
        await relay.sendEmail({
            html: '<p>Hi</p>',
            replyTo: { address: 'lead@example.com', name: 'Lead' },
            subject: 'New lead',
            to: ['sales@example.com', { address: 'cc@example.com', name: '' }],
        })
        const [url, init] = relayFetch.mock.calls[0] ?? []
        expect(url).toBe('https://relay.example/send')
        expect(init?.method).toBe('POST')
        expect(init?.headers).toMatchObject({
            'Authorization': 'Bearer relay-token',
            'Content-Type': 'application/json',
        })
        expect(init?.signal).toBeInstanceOf(AbortSignal)
        expect(sentBody()).toEqual({
            html: '<p>Hi</p>',
            replyTo: 'lead@example.com',
            subject: 'New lead',
            to: ['sales@example.com', 'cc@example.com'],
        })
    })

    test('passes base64 attachments through and encodes the rest', async () => {
        stubRelay(async () => Response.json({ ok: true }))
        await relay.sendEmail({
            attachments: [
                { content: 'JVBERg==', encoding: 'base64', filename: 'cv.pdf' },
                { content: 'plain text', filename: 'note.txt' },
                { content: Buffer.from('zip'), filename: 'work.zip' },
                { content: 'unnamed' },
                { path: '/etc/passwd' },
            ],
            subject: 's',
            text: 'body',
            to: 'hr@example.com',
        })
        expect(sentBody().attachments).toEqual([
            { content: 'JVBERg==', filename: 'cv.pdf' },
            {
                content: Buffer.from('plain text').toString('base64'),
                filename: 'note.txt',
            },
            {
                content: Buffer.from('zip').toString('base64'),
                filename: 'work.zip',
            },
            {
                content: Buffer.from('unnamed').toString('base64'),
                filename: 'attachment',
            },
        ])
    })

    test('throws on a non-2xx relay answer so the route reports send_failed', async () => {
        stubRelay(async () => new Response('bad gateway', { status: 502 }))
        await expect(
            relay.sendEmail({ subject: 's', text: 't', to: 'a@example.com' })
        ).rejects.toThrow('email relay failed with status 502')
    })

    test('propagates a timeout instead of resolving', async () => {
        stubRelay(async () => {
            throw new DOMException('timed out', 'TimeoutError')
        })
        await expect(
            relay.sendEmail({ subject: 's', text: 't', to: 'a@example.com' })
        ).rejects.toThrow('timed out')
    })
})
