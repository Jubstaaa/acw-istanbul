import type { Instrumentation } from 'next'

import { requestErrorRecord } from './request-error'

export async function register() {
    if (process.env.NEXT_RUNTIME !== 'nodejs') return

    if (process.env.NODE_ENV === 'production') {
        // Initialising Payload here runs its pending migrations (prodMigrations)
        // before the server accepts requests, so a failing migration stops the
        // container from ever turning healthy and the deploy rolls back, instead
        // of surfacing on the first admin request after the release went live.
        const { getPayload } = await import('payload')
        const { default: config } = await import('@payload-config')
        await getPayload({ config })
    }

    // The standalone server binds to HOSTNAME (the container's address in
    // Docker), not loopback.
    const host = process.env.HOSTNAME || '127.0.0.1'
    const port = process.env.PORT ?? 3000
    setTimeout(() => {
        fetch(`http://${host}:${port}/api/chat`).catch(() => {})
    }, 5000).unref()
}

export const onRequestError: Instrumentation.onRequestError = (
    error,
    request,
    context
) => {
    console.error(JSON.stringify(requestErrorRecord(error, request, context)))
}
