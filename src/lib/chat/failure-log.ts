import { APICallError, RetryError } from 'ai'

const FIVE_MINUTES = 5 * 60 * 1000

interface FailureLogOptions {
    log?: (message: string, error: unknown) => void
    now?: () => number
    windowMs?: number
}

// The chat degrades instead of failing when inference is down, so an outage
// would otherwise be invisible; logging every request would flood the log
// instead. One line per window, counting what it skipped, is enough to see it.
// (A plain timestamp: rate-limiter-flexible is async and request-keyed, which
// is more machinery than a log throttle needs.)
// AI SDK errors carry the request body (the visitor's chat text, or the whole
// embedding corpus) and the response; only what identifies the failure goes
// to the log.
function summarize(error: unknown): unknown {
    if (RetryError.isInstance(error)) {
        return {
            last: summarize(error.lastError),
            name: error.name,
            reason: error.reason,
        }
    }
    if (APICallError.isInstance(error)) {
        return {
            message: error.message,
            name: error.name,
            statusCode: error.statusCode,
            url: error.url,
        }
    }
    if (error instanceof Error) {
        return { message: error.message, name: error.name }
    }
    return String(error)
}

export function createFailureLog(
    message: string,
    {
        log = console.error,
        now = Date.now,
        windowMs = FIVE_MINUTES,
    }: FailureLogOptions = {}
): (error: unknown) => void {
    let lastLoggedAt: number | null = null
    let skipped = 0

    return error => {
        const at = now()
        if (lastLoggedAt !== null && at - lastLoggedAt < windowMs) {
            skipped += 1
            return
        }
        log(
            skipped > 0
                ? `${message} (${skipped} more since the last log)`
                : message,
            summarize(error)
        )
        lastLoggedAt = at
        skipped = 0
    }
}
