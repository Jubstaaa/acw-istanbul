import type { RateLimiterMemory } from 'rate-limiter-flexible'

import { clientIp } from './client-ip'
import { consume, tooMany } from './rate-limit'
import { sameOrigin } from './same-origin'

const DEFAULT_FORBIDDEN = { error: 'forbidden', ok: false }

export interface GuardOptions {
    forbiddenBody?: object
    limiters?: RateLimiterMemory[]
    precheck?: () => null | Response
}

export type GuardResult =
    | { ip: null | string; key: string; ok: true }
    | { ok: false; response: Response }

export async function consumeOrReject(
    limiter: RateLimiterMemory,
    key: string
): Promise<null | Response> {
    const result = await consume(limiter, key)
    return result.ok ? null : tooMany(result.retryAfter)
}

export function forbidden(body: object = DEFAULT_FORBIDDEN): Response {
    return Response.json(body, { status: 403 })
}

export async function guardRequest(
    request: Request,
    options: GuardOptions = {}
): Promise<GuardResult> {
    if (!sameOrigin(request)) {
        return { ok: false, response: forbidden(options.forbiddenBody) }
    }

    const rejected = options.precheck?.()
    if (rejected) return { ok: false, response: rejected }

    const ip = clientIp(request)
    const key = ip ?? 'unknown'
    for (const limiter of options.limiters ?? []) {
        const limited = await consumeOrReject(limiter, key)
        if (limited) return { ok: false, response: limited }
    }

    return { ip, key, ok: true }
}
