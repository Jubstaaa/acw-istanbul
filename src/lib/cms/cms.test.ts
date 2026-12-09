import { beforeEach, describe, expect, mock, test } from 'bun:test'

import type { Locale } from '@/i18n/routing'

const docs: Record<string, object[]> = {
    faq: [
        { answer: 'Evet.', question: 'Web sitesi yapıyor musunuz?' },
        { answer: '', question: 'Yarım kalmış soru' },
    ],
    landings: [
        {
            heroTitle: 'Kurumsal Web',
            sections: [{ body: 'Gövde', heading: 'Başlık' }, {}],
            slug: 'kurumsal-web',
        },
    ],
    references: [
        {
            href: 'https://brand.example',
            logo: { url: '/api/media/file/a.webp' },
            name: 'A',
        },
        { logo: null, name: 'B' },
    ],
    services: [
        {
            features: [{ item: 'Hız' }, { item: '' }],
            picto: { url: 'https://cdn.example/p.webp' },
            sections: [{ body: '', heading: '' }, { heading: 'Neden' }],
            slug: 'web-tasarim',
            title: 'Web Tasarım',
        },
    ],
    team: [{ name: 'Ada', photo: { url: '/api/media/file/ada.webp?v=2' } }],
}

const find = mock(async ({ collection }: { collection: string }) => ({
    docs: docs[collection] ?? [],
}))
const findGlobal = mock(async () => ({
    contact: {
        email: 'info@example.com',
        phones: [{ number: '+90 212' }, { number: '' }],
    },
    socials: [
        {
            icon: { url: 'https://cdn.example/x.svg' },
            label: 'X',
            url: 'https://x.example',
        },
        { icon: null, label: 'No icon', url: 'https://y.example' },
    ],
}))
void mock.module('payload', () => ({
    getPayload: async () => ({ find, findGlobal }),
}))
void mock.module('@payload-config', () => ({ default: {} }))
const actualCache = await import('next/cache')
void mock.module('next/cache', () => ({
    ...actualCache,
    unstable_cache: <T>(fn: T) => fn,
}))

const cms = await import('./cms')

const localeReaders = {
    getFaq: cms.getFaq,
    getLandings: cms.getLandings,
    getReferences: cms.getReferences,
    getServices: cms.getServices,
    getTeam: cms.getTeam,
}

beforeEach(() => find.mockClear())

describe('locale-keyed CMS reads', () => {
    test.each(Object.entries(localeReaders))(
        '%s refuses a locale the site does not serve, before any query',
        async (_name, read) => {
            await expect(read('x1.y' as Locale)).rejects.toThrow()
            expect(find).not.toHaveBeenCalled()
        }
    )

    test.each(Object.entries(localeReaders))(
        '%s reads a served locale',
        async (_name, read) => {
            await read('en')
            expect(find).toHaveBeenCalledTimes(1)
            expect(find.mock.calls[0]?.[0]).toMatchObject({ locale: 'en' })
        }
    )
})

describe('mapping CMS documents', () => {
    test('team members get empty strings for missing text and a relative photo', async () => {
        expect(await cms.getTeam('tr')).toEqual([
            {
                bio: '',
                code: '',
                name: 'Ada',
                photo: '/api/media/file/ada.webp?v=2',
                role: '',
            },
        ])
    })

    test('references keep a link only when one is set', async () => {
        expect(await cms.getReferences('tr')).toEqual([
            {
                href: 'https://brand.example',
                name: 'A',
                src: '/api/media/file/a.webp',
            },
            { href: null, name: 'B', src: null },
        ])
    })

    test('services drop empty features and sections', async () => {
        const [service] = await cms.getServices('tr')
        expect(service).toMatchObject({
            features: ['Hız'],
            picto: 'https://cdn.example/p.webp',
            sections: [{ body: '', heading: 'Neden' }],
            summary: '',
        })
        expect(await cms.getServiceBySlug('web-tasarim', 'tr')).toEqual(service)
        expect(await cms.getServiceBySlug('yok', 'tr')).toBeUndefined()
    })

    test('landings drop empty sections and are found by slug', async () => {
        const landing = await cms.getLandingBySlug('kurumsal-web', 'tr')
        expect(landing?.sections).toEqual([
            { body: 'Gövde', heading: 'Başlık' },
        ])
        expect(landing?.seoTitle).toBe('')
    })

    test('FAQ items without an answer are left out', async () => {
        expect(await cms.getFaq('tr')).toEqual([
            { a: 'Evet.', q: 'Web sitesi yapıyor musunuz?' },
        ])
    })

    test('site settings drop empty phones and socials without an icon', async () => {
        const settings = await cms.getSiteSettings()
        expect(settings.contact.email).toBe('info@example.com')
        expect(settings.contact.phones).toEqual(['+90 212'])
        expect(settings.socials).toEqual([
            {
                icon: 'https://cdn.example/x.svg',
                label: 'X',
                url: 'https://x.example',
            },
        ])
    })

    test('site settings that were never saved fall back to empty values', async () => {
        findGlobal.mockResolvedValueOnce({ contact: {} } as never)
        const settings = await cms.getSiteSettings()
        expect(settings.contact).toEqual({
            address: '',
            email: '',
            mapEmbedUrl: '',
            mapLat: 0,
            mapLng: 0,
            mapUrl: '',
            phones: [],
            whatsapp: '',
        })
        expect(settings.socials).toEqual([])
    })
})
