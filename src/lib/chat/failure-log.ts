import { APICallError, RetryError } from 'ai'

const FIVE_MINUTES = 5 * 60 * 1000

interface FailureLogOptions {
    log?: (message: string, error: unknown) => void
    now?: () => number
    windowMs?: number
}

export function createFailureLog(
    message: string,
    {
        log = console.error,
        now = Date.now,
        windowMs = FIVE_MINUTES,
    }: FailureLogOptions = {}
): (error: unknown) => void {
    let lastLoggedAt: null | number = null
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
