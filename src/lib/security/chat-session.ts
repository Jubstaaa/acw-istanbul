import { hkdfSync } from 'node:crypto'

import { jwtVerify, SignJWT } from 'jose'

// A Turnstile token is single-use, so re-sending it with the next chat message
// fails as a duplicate. The first successful verification mints a short-lived
// signed cookie and later messages present that instead.
export const CHAT_COOKIE = 'acw_chat_session'
const SESSION_SECONDS = 2 * 60 * 60
const AUDIENCE = 'acw-chat'

// Derived rather than used directly, so a chat token can never double as a
// Payload credential even though both come from PAYLOAD_SECRET.
function key(): Uint8Array | null {
    const secret = process.env.PAYLOAD_SECRET
    if (!secret) return null
    return new Uint8Array(
        hkdfSync('sha256', secret, '', 'acw-chat-session', 32)
    )
}

export async function mintChatSession(): Promise<{
    maxAge: number
    value: string
}> {
    const k = key()
    if (!k) throw new Error('PAYLOAD_SECRET is not set')

    const value = await new SignJWT({})
        .setProtectedHeader({ alg: 'HS256' })
        .setAudience(AUDIENCE)
        .setIssuedAt()
        .setExpirationTime(`${SESSION_SECONDS}s`)
        .sign(k)
    return { maxAge: SESSION_SECONDS, value }
}

export async function chatSessionValid(
    value: string | undefined
): Promise<boolean> {
    const k = key()
    if (!k || !value) return false
    try {
        await jwtVerify(value, k, { algorithms: ['HS256'], audience: AUDIENCE })
        return true
    } catch {
        return false
    }
}
