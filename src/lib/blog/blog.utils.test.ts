import { describe, expect, spyOn, test } from 'bun:test'

import type { Media, Post } from '@/payload-types'

import { mediaPath, slugifyTag, toMeta, toSearchDoc } from './blog.utils'

const media = (url: string) => ({ url }) as unknown as Media

describe('mediaPath', () => {
    test('keeps an absolute CDN URL intact', () => {
        const url = 'https://acw.fra1.cdn.digitaloceanspaces.com/media/x.webp'
        expect(mediaPath(media(url))).toBe(url)
    })

    test('strips the host from a Payload file route', () => {
        expect(
            mediaPath(media('http://localhost:3000/api/media/file/x.webp?v=1'))
        ).toBe('/api/media/file/x.webp?v=1')
    })

    test('returns null without a cover', () => {
        expect(mediaPath(null)).toBeNull()
        expect(mediaPath(42)).toBeNull()
    })
})

describe('slugifyTag', () => {
    test.each([
        ['Sosyal Medya', 'sosyal-medya'],
        ['Dijital Pazarlama İpuçları', 'dijital-pazarlama-ipuclari'],
        ['Şirket Görünürlüğü', 'sirket-gorunurlugu'],
        ['  SEO & Google Ads  ', 'seo-google-ads'],
        ['IŞIK Iğdır', 'isik-igdir'],
        ['ıI İi', 'ii-ii'],
        ['SosyalMedya', 'sosyalmedya'],
        ['Q&A 50%', 'q-a-50'],
        ['E-Ticaret', 'e-ticaret'],
        ['Web 3.0', 'web-3-0'],
        ['ÖĞÜT Çanakkale', 'ogut-canakkale'],
    ])('%p -> %p', (name, slug) => {
        expect(slugifyTag(name)).toBe(slug)
    })
})

describe('toMeta', () => {
    test('keeps populated categories and drops bare ids', () => {
        const post = {
            categories: [
                {
                    createdAt: '',
                    id: 1,
                    name: 'Tasarım',
                    slug: 'tasarim',
                    updatedAt: '',
                },
                7,
            ],
            createdAt: '2026-01-01',
            id: 3,
            slug: 'yazi',
            title: 'Yazı',
            updatedAt: '2026-01-02',
        } satisfies Post
        const meta = toMeta(post)
        expect(meta.categories).toEqual(['tasarim'])
        expect(meta.categoryNames).toEqual(['Tasarım'])
    })
})

describe('toSearchDoc', () => {
    const post = {
        createdAt: '2026-01-01',
        excerpt: 'Özet',
        id: 3,
        slug: 'yazi',
        tags: ['seo', 'reklam'],
        title: 'Yazı',
        updatedAt: '2026-01-02T10:00:00.000Z',
    } satisfies Post

    test('carries updatedAt so an edit of any length re-embeds the post', () => {
        expect(toSearchDoc(post)).toEqual({
            body: '',
            excerpt: 'Özet',
            slug: 'yazi',
            tags: 'seo reklam',
            title: 'Yazı',
            updatedAt: '2026-01-02T10:00:00.000Z',
        })
    })

    test('logs the slug of a post whose content cannot become text', () => {
        const error = spyOn(console, 'error').mockImplementation(() => {})
        const broken = {
            ...post,
            content: { root: { children: [null] } },
        } as unknown as Post

        expect(toSearchDoc(broken).body).toBe('')
        expect(String(error.mock.calls[0]?.[0])).toContain('yazi')
        error.mockRestore()
    })
})
