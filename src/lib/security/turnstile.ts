const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

const TEST_SECRET = /^[123]x0+AA$/

const MAX_TOKEN_LENGTH = 2048

const CONFIG_ERRORS = new Set(['invalid-input-secret', 'missing-input-secret'])

export async function verifyTurnstile(
    token: unknown,
    remoteip: null | string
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

function secret(): null | string {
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
