import { describe, expect, test } from 'bun:test'

import { requestErrorRecord } from './request-error'

const request = {
    headers: { cookie: 'payload-token=secret', referer: 'https://x' },
    method: 'GET',
    path: '/blog/yazi?utm=1',
}
const context = {
    renderSource: 'react-server-components',
    revalidateReason: undefined,
    routePath: '/[locale]/blog/[slug]',
    routerKind: 'App Router',
    routeType: 'render',
} as const

describe('requestErrorRecord', () => {
    test('keeps the route, the digest and the message', () => {
        const error = Object.assign(new Error('SQLITE_BUSY'), {
            digest: '123',
        })
        expect(requestErrorRecord(error, request, context)).toEqual({
            digest: '123',
            level: 'error',
            message: 'SQLITE_BUSY',
            method: 'GET',
            msg: 'request failed',
            path: '/blog/yazi',
            routePath: '/[locale]/blog/[slug]',
            routeType: 'render',
        })
    })

    test('never copies request headers, which carry session cookies', () => {
        const record = requestErrorRecord(new Error('x'), request, context)
        expect(JSON.stringify(record)).not.toContain('payload-token')
    })

    test('describes a thrown value that is not an Error', () => {
        const record = requestErrorRecord('boom', request, context)
        expect(record.message).toBe('boom')
        expect(record.digest).toBeUndefined()
    })
    test('drops the query string and password-reset tokens from the path', () => {
        const reset = requestErrorRecord(
            new Error('x'),
            { ...request, path: '/admin/reset/abc123?next=/admin' },
            context
        )
        expect(reset.path).toBe('/admin/reset/[token]')
    })
})
