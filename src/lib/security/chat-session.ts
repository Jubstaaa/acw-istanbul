import { jwtVerify, SignJWT } from 'jose'
import { hkdfSync } from 'node:crypto'

export const CHAT_COOKIE = 'acw_chat_session'
const SESSION_SECONDS = 2 * 60 * 60
const AUDIENCE = 'acw-chat'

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

function key(): null | Uint8Array {
    const secret = process.env.PAYLOAD_SECRET
    if (!secret) return null
    return new Uint8Array(
        hkdfSync('sha256', secret, '', 'acw-chat-session', 32)
    )
}
