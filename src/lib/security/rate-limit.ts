import { RateLimiterMemory, RateLimiterRes } from 'rate-limiter-flexible'

// In-process on purpose: the site runs as a single container and is not behind
// Cloudflare, so there is no edge to hand this to. Counters reset on restart.
export function createLimiter(options: {
    duration: number
    points: number
}): RateLimiterMemory {
    return new RateLimiterMemory(options)
}

export interface RateResult {
    ok: boolean
    retryAfter: number
}

export async function consume(
    limiter: RateLimiterMemory,
    key: string
): Promise<RateResult> {
    try {
        await limiter.consume(key)
        return { ok: true, retryAfter: 0 }
    } catch (error) {
        if (error instanceof RateLimiterRes) {
            return {
                ok: false,
                retryAfter: Math.max(1, Math.ceil(error.msBeforeNext / 1000)),
            }
        }
        throw error
    }
}

export function tooMany(retryAfter: number): Response {
    return Response.json(
        { error: 'rate_limited', ok: false },
        { headers: { 'Retry-After': String(retryAfter) }, status: 429 }
    )
}
