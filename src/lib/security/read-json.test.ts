import { describe, expect, test } from 'bun:test'

import { readJson } from './read-json'

const req = (body: string, headers: Record<string, string> = {}) =>
    new Request('https://www.acwistanbul.com/api/x', {
        body,
        headers,
        method: 'POST',
    })

describe('readJson', () => {
    test('parses a body within the limit', async () => {
        const result = await readJson(req('{"a":1}'), 100)
        expect(result).toEqual({ body: { a: 1 }, ok: true })
    })

    test('answers 400 on malformed JSON', async () => {
        const result = await readJson(req('{nope'), 100)
        expect(!result.ok && result.response.status).toBe(400)
    })

    test('answers 413 when the body is larger than the limit', async () => {
        const result = await readJson(req(JSON.stringify('x'.repeat(200))), 100)
        expect(!result.ok && result.response.status).toBe(413)
    })

    test('answers 413 from Content-Length without reading the body', async () => {
        const result = await readJson(
            req('{}', { 'content-length': '5000' }),
            100
        )
        expect(!result.ok && result.response.status).toBe(413)
    })
})
