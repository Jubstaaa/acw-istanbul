import { describe, expect, test } from 'bun:test'

import type { SiteSettings } from '@/lib/cms/cms'

import { siteConfig } from '@/content/site-config'

import {
    blogListSchema,
    blogPostingSchema,
    breadcrumbSchema,
    faqPageSchema,
    serviceSchema,
    siteGraph,
    teamSchema,
    videoSchema,
} from './json-ld'

const CDN = 'https://acw.fra1.cdn.digitaloceanspaces.com/media/cover.webp'
const domain = siteConfig.domain

const post = {
    date: '2026-01-01',
    description: 'd',
    locale: 'tr' as const,
    slug: 's',
    title: 't',
}

const settings: SiteSettings = {
    contact: {
        address: 'Levent',
        email: 'info@example.com',
        mapEmbedUrl: '',
        mapLat: 41,
        mapLng: 29,
        mapUrl: '',
        phones: ['+90 212 000 00 00'],
        whatsapp: '',
    },
    socials: [
        { icon: null, label: 'Instagram', url: 'https://instagram.com/acw' },
        { icon: null, label: 'Mail', url: 'mailto:info@example.com' },
    ],
}

describe('asset URLs', () => {
    test('keep an absolute CDN cover intact', () => {
        expect(blogPostingSchema({ ...post, cover: CDN }).image).toBe(CDN)
    })

    test('prefix a site-relative cover with the domain', () => {
        expect(
            blogPostingSchema({ ...post, cover: '/api/media/file/x.webp' })
                .image
        ).toBe(`${domain}/api/media/file/x.webp`)
    })

    test('fall back to the logo without a cover', () => {
        expect(blogPostingSchema(post).image).toContain('logo.webp')
    })

    test('keep absolute video and thumbnail URLs intact', () => {
        const schema = videoSchema({
            contentUrl: CDN,
            description: 'd',
            name: 'n',
            thumbnail: CDN,
            uploadDate: '2026-01-01',
        })
        expect(schema.contentUrl).toBe(CDN)
        expect(schema.thumbnailUrl).toBe(CDN)
    })

    test('keep an absolute team photo and omit a missing one', () => {
        const [withPhoto, without] = teamSchema([
            { name: 'a', photo: CDN, role: 'r' },
            { name: 'b', photo: null, role: 'r' },
        ]).itemListElement
        expect(withPhoto?.item).toHaveProperty('image', CDN)
        expect(without?.item).not.toHaveProperty('image')
    })
})

describe('page schemas', () => {
    test('blog posting uses modified date when present', () => {
        expect(
            blogPostingSchema({ ...post, modified: '2026-02-01' }).dateModified
        ).toBe('2026-02-01')
        expect(blogPostingSchema(post).dateModified).toBe('2026-01-01')
    })

    test('blog list numbers posts from 1 with localized URLs', () => {
        const schema = blogListSchema('en', [{ slug: 'a', title: 'A' }])
        expect(schema.mainEntity.itemListElement).toEqual([
            {
                '@type': 'ListItem',
                'name': 'A',
                'position': 1,
                'url': `${domain}/en/blog/a`,
            },
        ])
    })

    test('breadcrumbs resolve paths for the locale', () => {
        const [crumb] = breadcrumbSchema('tr', [
            { name: 'Blog', path: '/blog' },
        ]).itemListElement
        expect(crumb).toMatchObject({ item: `${domain}/blog`, position: 1 })
    })

    test('FAQ maps questions to answers', () => {
        expect(faqPageSchema([{ a: 'A', q: 'Q' }]).mainEntity[0]).toMatchObject(
            { acceptedAnswer: { text: 'A' }, name: 'Q' }
        )
    })

    test('service links to its page and the organization', () => {
        const schema = serviceSchema('en', {
            description: 'd',
            name: 'Web',
            slug: 'web',
        })
        expect(schema.url).toBe(`${domain}/en/web`)
        expect(schema.provider['@id']).toBe(`${domain}/#organization`)
    })

    test('site graph keeps only web links in sameAs', () => {
        const [org, business, website] = siteGraph('tr', settings)['@graph']
        expect(org).toMatchObject({ sameAs: ['https://instagram.com/acw'] })
        expect(business).toMatchObject({
            address: { streetAddress: 'Levent' },
            telephone: '+90 212 000 00 00',
        })
        expect(website).toMatchObject({ inLanguage: 'tr', url: domain })
    })
})
