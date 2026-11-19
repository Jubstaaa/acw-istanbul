const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

// Cloudflare's documented dummy secrets (always pass / always fail / token
// already spent). Accepting one in production would switch bot protection off.
const TEST_SECRET = /^[123]x0+AA$/

function secret(): string | null {
    const value = process.env.TURNSTILE_SECRET
    if (process.env.NODE_ENV === 'production') {
        if (!value || TEST_SECRET.test(value)) {
            console.error(
                '[turnstile] TURNSTILE_SECRET is missing or a test key; refusing all challenges'
            )
            return null
        }
    }
    return value || null
}

export async function verifyTurnstile(
    token: string | undefined,
    remoteip: string | null
): Promise<boolean> {
    const key = secret()
    if (!key) return process.env.NODE_ENV !== 'production'
    if (!token) return false

    const body = new URLSearchParams({ response: token, secret: key })
    if (remoteip) body.set('remoteip', remoteip)

    try {
        const res = await fetch(VERIFY_URL, {
            body,
            method: 'POST',
            signal: AbortSignal.timeout(8000),
        })
        const result = (await res.json()) as { success?: boolean }
        return result.success === true
    } catch (error) {
        console.error('[turnstile] siteverify failed', error)
        return false
    }
}
