import { afterEach, describe, expect, test } from 'bun:test'

import { chatSessionValid, mintChatSession } from './chat-session'

const env = process.env as Record<string, string | undefined>
const saved = env.PAYLOAD_SECRET

afterEach(() => {
    env.PAYLOAD_SECRET = saved
})

describe('chat session token', () => {
    test('a freshly minted session verifies', async () => {
        env.PAYLOAD_SECRET = 'test-secret-with-enough-entropy'
        const session = await mintChatSession()

        expect(session.maxAge).toBe(7200)
        expect(await chatSessionValid(session.value)).toBe(true)
    })

    test('a token signed with another secret is rejected', async () => {
        env.PAYLOAD_SECRET = 'first-secret'
        const session = await mintChatSession()

        env.PAYLOAD_SECRET = 'second-secret'
        expect(await chatSessionValid(session.value)).toBe(false)
    })

    test('garbage and missing values are rejected', async () => {
        env.PAYLOAD_SECRET = 'test-secret-with-enough-entropy'

        expect(await chatSessionValid(undefined)).toBe(false)
        expect(await chatSessionValid('')).toBe(false)
        expect(await chatSessionValid('1999999999999.deadbeef')).toBe(false)
    })

    test('refuses to mint or verify without a secret', async () => {
        delete env.PAYLOAD_SECRET

        expect(mintChatSession()).rejects.toThrow()
        expect(await chatSessionValid('anything')).toBe(false)
    })
})
