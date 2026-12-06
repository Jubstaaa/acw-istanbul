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
    test('lets the browser report errors to the GlitchTip ingest path', async () => {
        const csp = (await headerMap()).get('content-security-policy') ?? ''
        const connect = csp.split('; ').find(d => d.startsWith('connect-src'))
        expect(connect).toContain('https://errors.webgooh.tech/api/')
    })
    test('lets Yandex Metrica open its webvisor frame', async () => {
        const csp = (await headerMap()).get('content-security-policy') ?? ''
        const frame = csp.split('; ').find(d => d.startsWith('frame-src'))
        expect(frame).toContain('https://mc.yandex.com')
    })
})

describe('client hints', () => {
    test('asks for the colour-scheme hint on the admin only, so public pages load without a restart', async () => {
        const rules = (await config.headers?.()) ?? []
        const keysFor = (source: string) =>
            rules
                .filter(rule => rule.source === source)
                .flatMap(rule => rule.headers.map(h => h.key.toLowerCase()))

        expect(keysFor('/:path*')).not.toContain('critical-ch')
        expect(keysFor('/:path*')).not.toContain('accept-ch')
        expect(keysFor('/admin/:path*')).toContain('critical-ch')
    })
})

describe('redirects', () => {
    const redirects = async () => (await config.redirects?.()) ?? []

    test('are all permanent, so search engines move the indexed URLs', async () => {
        const rules = await redirects()
        expect(rules.length).toBeGreaterThan(0)
        expect(rules.every(rule => rule.permanent)).toBe(true)
    })

    test('send every legacy upload URL to its WebP on the CDN', async () => {
        const rules = await redirects()
        for (const ext of ['png', 'jpg', 'jpeg', 'webp']) {
            const rule = rules.find(
                r => r.source === `/api/media/file/:name.${ext}`
            )
            expect(rule?.destination).toBe(
                'https://acw.fra1.cdn.digitaloceanspaces.com/media/:name.webp'
            )
        }
    })

    test('fold the English blog into the Turkish one', async () => {
        const rules = await redirects()
        expect(
            rules.find(r => r.source === '/en/blog/:path*')?.destination
        ).toBe('/blog/:path*')
    })
})
