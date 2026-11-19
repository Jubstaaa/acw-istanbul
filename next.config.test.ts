import { describe, expect, test } from 'bun:test'

import config from './next.config'

async function headerMap() {
    const rules = (await config.headers?.()) ?? []
    const all = rules.find(r => r.source === '/:path*')
    return new Map(all?.headers.map(h => [h.key.toLowerCase(), h.value]))
}

describe('security headers', () => {
    test('sends Permissions-Policy and COOP, not the deprecated X-XSS-Protection', async () => {
        const headers = await headerMap()
        expect(headers.get('permissions-policy')).toContain('camera=()')
        expect(headers.get('cross-origin-opener-policy')).toBe(
            'same-origin-allow-popups'
        )
        expect(headers.has('x-xss-protection')).toBe(false)
    })

    test('lets the Meta Pixel reach its Conversions API Gateway', async () => {
        const csp = (await headerMap()).get('content-security-policy') ?? ''
        const connect = csp.split('; ').find(d => d.startsWith('connect-src'))
        expect(connect).toContain('https://*.conversionsapigateway.com')
        expect(connect).toContain(
            'https://mpc2-prod-28-is5qnl632q-ue.a.run.app'
        )
        expect(connect).not.toContain('*.run.app')
    })
    test('lets Yandex Metrica open its webvisor frame', async () => {
        const csp = (await headerMap()).get('content-security-policy') ?? ''
        const frame = csp.split('; ').find(d => d.startsWith('frame-src'))
        expect(frame).toContain('https://mc.yandex.com')
    })
})
