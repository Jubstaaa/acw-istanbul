import type { Instrumentation } from 'next'

type Args = Parameters<Instrumentation.onRequestError>

export function loggablePath(path: string) {
    const pathname = new URL(path, 'http://log.invalid').pathname
    return pathname.replace(/^\/admin\/reset\/[^/]+/, '/admin/reset/[token]')
}

export function requestErrorRecord(
    error: Args[0],
    request: Args[1],
    context: Args[2]
) {
    const digest =
        typeof error === 'object' && error !== null && 'digest' in error
            ? String(error.digest)
            : undefined
    return {
        digest,
        level: 'error',
        message: error instanceof Error ? error.message : String(error),
        method: request.method,
        msg: 'request failed',
        path: loggablePath(request.path),
        routePath: context.routePath,
        routeType: context.routeType,
    }
}
