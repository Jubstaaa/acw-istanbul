import { describe, expect, test } from 'bun:test'

import { clientIp } from './client-ip'

const req = (headers: Record<string, string>) =>
    new Request('https://www.acwistanbul.com/api/x', { headers })

describe('clientIp', () => {
    test('reads the X-Real-IP header Caddy sets from the socket address', () => {
        expect(clientIp(req({ 'x-real-ip': '203.0.113.7' }))).toBe(
            '203.0.113.7'
        )
    })

    test('ignores a client-supplied X-Forwarded-For chain', () => {
        expect(
            clientIp(
                req({
                    'x-forwarded-for': '1.1.1.1, 203.0.113.7',
                    'x-real-ip': '203.0.113.7',
                })
            )
        ).toBe('203.0.113.7')
        expect(clientIp(req({ 'x-forwarded-for': '1.1.1.1' }))).toBeNull()
    })

    test('never trusts CF-Connecting-IP, since no Cloudflare proxy sits in front', () => {
        expect(clientIp(req({ 'cf-connecting-ip': '1.1.1.1' }))).toBeNull()
    })

    test('rejects a value that is not an IP address', () => {
        expect(clientIp(req({ 'x-real-ip': 'not-an-ip' }))).toBeNull()
    })

    test('accepts IPv6', () => {
        expect(clientIp(req({ 'x-real-ip': '2001:db8::1' }))).toBe(
            '2001:db8::1'
        )
    })
})
