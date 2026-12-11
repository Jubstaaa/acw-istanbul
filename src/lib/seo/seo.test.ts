import { describe, expect, test } from 'bun:test'

import { siteConfig } from '@/content/site-config'

import {
    absoluteUrl,
    assetUrl,
    blogAlternates,
    localizedAlternates,
    localizedPath,
    metaDescription,
} from './seo'

const domain = siteConfig.domain

describe('localizedPath', () => {
    test.each([
        ['tr', '/', '/'],
        ['tr', 'blog', '/blog'],
        ['tr', '//blog', '/blog'],
        ['en', '/', '/en'],
        ['en', '/blog', '/en/blog'],
    ] as const)('%s %s → %s', (locale, path, expected) => {
        expect(localizedPath(locale, path)).toBe(expected)
    })
})

describe('absoluteUrl and assetUrl', () => {
    test('absoluteUrl prefixes the localized path', () => {
        expect(absoluteUrl('en', '/ekip')).toBe(`${domain}/en/ekip`)
    })

    test('assetUrl resolves a site path against the domain', () => {
        expect(assetUrl('/a.webp')).toBe(`${domain}/a.webp`)
    })

    test('assetUrl passes an absolute URL through', () => {
        const cdn = 'https://cdn.example.com/a.webp'
        expect(assetUrl(cdn)).toBe(cdn)
    })
})

describe('alternates', () => {
    test('localized pages list both languages with tr as default', () => {
        expect(localizedAlternates('en', '/ekip')).toEqual({
            canonical: '/en/ekip',
            languages: {
                'en': '/en/ekip',
                'tr': '/ekip',
                'x-default': '/ekip',
            },
        })
    })

    test('blog pages are Turkish only', () => {
        expect(blogAlternates('/blog')).toEqual({
            canonical: '/blog',
            languages: { 'tr': '/blog', 'x-default': '/blog' },
        })
    })
})

describe('metaDescription', () => {
    test('collapses whitespace and keeps short text', () => {
        expect(metaDescription('  a \n b  ')).toBe('a b')
    })

    test('cuts long text at a word boundary with an ellipsis', () => {
        expect(metaDescription('one two three, four', 14)).toBe('one two…')
    })

    test('cuts mid-word when there is no space to cut at', () => {
        expect(metaDescription('abcdefghij', 5)).toBe('abcde…')
    })
})
