import { describe, expect, test } from 'bun:test'

import { services } from '@/content/site-config'

import { buildChatLinkPolicy, isSafeChatLink } from './chat-links'

const policy = buildChatLinkPolicy(
    ['https://www.instagram.com/acwistanbul', 'not a url', ''],
    'Info@AcwIstanbul.com'
)

describe('isSafeChatLink', () => {
    test.each([
        ['the home page', '/'],
        ['a static page with a trailing slash', '/iletisim/'],
        ['a static page with a query and hash', '/blog?page=2#top'],
        ['a blog post', '/blog/marka-stratejisi-2026'],
        ['the site mailbox in any case', 'mailto:info@acwistanbul.com'],
        ['a phone number', 'tel:+902120000000'],
        ['an allowed social profile', 'https://www.instagram.com/p/abc'],
    ])('allows %s', (_case, href) => {
        expect(isSafeChatLink(href, policy)).toBe(true)
    })

    test('allows every service page', () => {
        for (const { slug } of services) {
            expect(isSafeChatLink(`/${slug}`, policy)).toBe(true)
        }
    })

    test.each([
        ['no href', undefined],
        ['an unknown internal page', '/admin'],
        ['a nested blog path', '/blog/a/b'],
        ['a protocol-relative URL', '//evil.example/blog'],
        ['another mailbox', 'mailto:attacker@example.com'],
        ['a javascript: URL', 'javascript:alert(1)'],
        ['a data: URL', 'data:text/html,<script>alert(1)</script>'],
        ['an unlisted host', 'https://evil.example/'],
        ['a lookalike host', 'https://www.instagram.com.evil.example/'],
        ['a malformed URL', 'https://'],
    ])('refuses %s', (_case, href) => {
        expect(isSafeChatLink(href, policy)).toBe(false)
    })
})
