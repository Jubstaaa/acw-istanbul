const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

// Cloudflare's documented dummy secrets (always pass / always fail / token
// already spent). Accepting one in production would switch bot protection off.
const TEST_SECRET = /^[123]x0+AA$/

// Cloudflare documents 2048 characters as the maximum token length.
const MAX_TOKEN_LENGTH = 2048

const CONFIG_ERRORS = new Set(['invalid-input-secret', 'missing-input-secret'])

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

// Takes the raw client value so malformed tokens are refused here, before any
// outbound call, whatever route they came through.
export async function verifyTurnstile(
    token: unknown,
    remoteip: string | null
): Promise<boolean> {
    const key = secret()
    if (!key) return process.env.NODE_ENV !== 'production'
    if (
        typeof token !== 'string' ||
        token.length === 0 ||
        token.length > MAX_TOKEN_LENGTH
    ) {
        return false
    }

    const body = new URLSearchParams({ response: token, secret: key })
    if (remoteip) body.set('remoteip', remoteip)

    try {
        const res = await fetch(VERIFY_URL, {
            body,
            method: 'POST',
            signal: AbortSignal.timeout(8000),
        })
        if (!res.ok) {
            console.error('[turnstile] siteverify answered HTTP', res.status)
            return false
        }
        const result = (await res.json()) as {
            'error-codes'?: string[]
            'success'?: boolean
        }
        // A bad key makes every visitor look like a bot, so it must be visible.
        const codes = result['error-codes'] ?? []
        if (codes.some(code => CONFIG_ERRORS.has(code))) {
            console.error('[turnstile] siteverify rejected the secret', codes)
        }
        return result.success === true
    } catch (error) {
        console.error('[turnstile] siteverify failed', error)
        return false
    }
}
