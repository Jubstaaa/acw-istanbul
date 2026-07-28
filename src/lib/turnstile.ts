import { createHmac, timingSafeEqual } from 'crypto'

const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

// No secret configured (local dev, CI build) means the challenge is skipped;
// production sets TURNSTILE_SECRET so every protected endpoint verifies.
export function turnstileEnabled(): boolean {
    return Boolean(process.env.TURNSTILE_SECRET)
}

// Only Caddy can reach the app (it is published on 127.0.0.1 alone) and it sets
// both headers itself, so a visitor cannot forge them. Deliberately no
// CF-Connecting-IP here even once the site sits behind Cloudflare: Caddy's
// trusted_proxies resolves the real visitor address into {client_ip} and writes
// that to X-Real-IP, so the app needs no knowledge of the CDN — and reading the
// raw header would become attacker-controlled input the moment the proxy were
// removed.
export function clientIp(req: Request): string {
    const real = req.headers.get('x-real-ip')
    if (real) return real.trim()
    const fwd = req.headers.get('x-forwarded-for')
    if (fwd) return fwd.split(',')[0].trim()
    return 'unknown'
}

export async function verifyTurnstile(
    token: string | undefined,
    remoteip: string
): Promise<boolean> {
    if (!turnstileEnabled()) return true
    if (!token) return false

    try {
        const res = await fetch(VERIFY_URL, {
            body: new URLSearchParams({
                remoteip,
                response: token,
                secret: process.env.TURNSTILE_SECRET as string,
            }),
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            method: 'POST',
            signal: AbortSignal.timeout(8000),
        })
        const result = (await res.json()) as { success?: boolean }
        return result.success === true
    } catch {
        return false
    }
}

// A Turnstile token is single-use, so re-sending it with the next chat message
// fails as a duplicate. The first successful verification mints a short-lived
// HMAC-signed cookie and later messages present that instead.
export const CHAT_COOKIE = 'acw_chat_ok'
const SESSION_MS = 2 * 60 * 60 * 1000

function sign(exp: string): string {
    return createHmac('sha256', process.env.PAYLOAD_SECRET ?? '')
        .update(exp)
        .digest('hex')
}

export function mintChatSession(): { maxAge: number; value: string } {
    const exp = String(Date.now() + SESSION_MS)
    return { maxAge: SESSION_MS / 1000, value: `${exp}.${sign(exp)}` }
}

export function chatSessionValid(value: string | undefined): boolean {
    if (!value) return false
    const [exp, mac] = value.split('.')
    if (!exp || !mac || Date.now() > Number(exp)) return false
    const expected = sign(exp)
    return (
        mac.length === expected.length &&
        timingSafeEqual(Buffer.from(mac), Buffer.from(expected))
    )
}
