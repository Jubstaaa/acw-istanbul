import { describe, expect, test } from 'bun:test'

import { chatReply } from './chat-reply'

describe('chatReply', () => {
    test('streams the answer followed by its follow-up chips', async () => {
        const body = await chatReply('Hello', {
            suggestions: ['Pricing?', 'Contact'],
        }).text()
        expect(body).toContain('"delta":"Hello"')
        expect(body.indexOf('"delta":"Hello"')).toBeLessThan(
            body.indexOf('"type":"data-suggestions"')
        )
        expect(body).toContain('"items":["Pricing?","Contact"]')
    })

    test('sends no chips part when there are none', async () => {
        const body = await chatReply('Hello', { suggestions: [] }).text()
        expect(body).not.toContain('data-suggestions')
    })
})
