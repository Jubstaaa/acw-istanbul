import type { Instrumentation } from 'next'

import { requestErrorRecord } from './request-error'

export async function register() {
    if (process.env.NEXT_RUNTIME !== 'nodejs') return

    if (process.env.NODE_ENV === 'production') {
        const { getPayload } = await import('payload')
        const { default: config } = await import('@payload-config')
        await getPayload({ config })
    }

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
