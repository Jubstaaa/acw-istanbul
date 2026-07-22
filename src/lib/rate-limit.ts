interface Bucket {
    count: number
    reset: number
}

const store = new Map<string, Bucket>()

function clientIp(req: Request): string {
    // Behind Cloudflare the origin only accepts CF traffic, so CF-Connecting-IP
    // is the real client IP and cannot be spoofed (CF overwrites any client
    // value). Prefer it; fall back to forwarded headers for local dev.
    const cf = req.headers.get('cf-connecting-ip')
    if (cf) return cf.trim()
    const fwd = req.headers.get('x-forwarded-for')
    if (fwd) return fwd.split(',')[0].trim()
    return req.headers.get('x-real-ip') ?? 'unknown'
}

export interface RateResult {
    ok: boolean
    retryAfter: number
}

export function rateLimit(
    req: Request,
    name: string,
    max: number,
    windowSec: number
): RateResult {
    const now = Date.now()

    if (store.size > 5000) {
        for (const [k, v] of store) if (now > v.reset) store.delete(k)
    }

    const key = `${name}:${clientIp(req)}`
    const bucket = store.get(key)

    if (!bucket || now > bucket.reset) {
        store.set(key, { count: 1, reset: now + windowSec * 1000 })
        return { ok: true, retryAfter: 0 }
    }

    if (bucket.count >= max) {
        return { ok: false, retryAfter: Math.ceil((bucket.reset - now) / 1000) }
    }

    bucket.count += 1
    return { ok: true, retryAfter: 0 }
}

export function tooMany(retryAfter: number): Response {
    return new Response(JSON.stringify({ error: 'rate_limited' }), {
        headers: {
            'Content-Type': 'application/json',
            'Retry-After': String(retryAfter),
        },
        status: 429,
    })
}
