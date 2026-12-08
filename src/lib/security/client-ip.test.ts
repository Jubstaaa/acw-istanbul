import { describe, expect, test } from 'bun:test'

import { clientIp } from './client-ip'

const req = (headers: Record<string, string>) =>
    new Request('https://www.acwistanbul.com/api/x', { headers })

describe('clientIp', () => {
    test('reads the CF-Connecting-IP header the proxy sets from the client address', () => {
        expect(clientIp(req({ 'cf-connecting-ip': '203.0.113.7' }))).toBe(
            '203.0.113.7'
        )
    })

    test('ignores a client-supplied X-Forwarded-For chain', () => {
        expect(
            clientIp(
                req({
                    'cf-connecting-ip': '203.0.113.7',
                    'x-forwarded-for': '1.1.1.1, 203.0.113.7',
                })
            )
        ).toBe('203.0.113.7')
        expect(clientIp(req({ 'x-forwarded-for': '1.1.1.1' }))).toBeNull()
    })

    test('ignores X-Real-IP, which cloudflared passes through unchanged', () => {
        expect(clientIp(req({ 'x-real-ip': '1.1.1.1' }))).toBeNull()
    })

    test('rejects a value that is not an IP address', () => {
        expect(clientIp(req({ 'cf-connecting-ip': 'not-an-ip' }))).toBeNull()
    })

    test('accepts IPv6', () => {
        expect(clientIp(req({ 'cf-connecting-ip': '2001:db8::1' }))).toBe(
            '2001:db8::1'
        )
    })
})
