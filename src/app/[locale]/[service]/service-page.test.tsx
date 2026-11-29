import { beforeEach, describe, expect, mock, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'

interface ServiceDoc {
    features: string[]
    intro: string
    listIcon: string
    picto: string
    sections: { body: string; heading: string }[]
    subtitle: string
    summary: string
    title: string
}

let current: ServiceDoc | undefined
let landing: object | undefined

const doc = (extra: Partial<ServiceDoc> = {}): ServiceDoc => ({
    features: ['Etiket: açıklama', 'Düz madde'],
    intro: 'Birinci paragraf.\n\nİkinci paragraf.',
    listIcon: 'bolt',
    picto: 'https://cdn.example/picto.webp',
    sections: [{ body: '@@H@@ Başlık\n\nGövde metni', heading: 'Başlık' }],
    subtitle: 'Alt başlık',
    summary: 'Özet cümlesi',
    title: 'CMS başlığı',
    ...extra,
})

void mock.module('@/lib/cms/cms', () => ({
    getLandingBySlug: async () => landing,
    getServiceBySlug: async () => current,
}))
void mock.module('next-intl/server', () => ({
    getLocale: async () => 'tr',
    getTranslations: async () => (key: string) => key,
}))
void mock.module('@/i18n/navigation', () => ({
    Link: ({ children, href }: { children: React.ReactNode; href: string }) => (
        <a href={href}>{children}</a>
    ),
}))
function LandingView() {
    return null
}
void mock.module('./_components/landing', () => ({ LandingView }))
void mock.module('@/lib/seo/json-ld', () => ({
    breadcrumbSchema: () => ({}),
    serviceSchema: () => ({}),
}))
void mock.module('@/lib/seo/seo', () => ({
    blogAlternates: (path: string) => ({ canonical: path }),
    localizedAlternates: (_locale: string, path: string) => ({
        canonical: path,
    }),
    localizedPath: (locale: string, path: string) => `/${locale}${path}`,
}))
void mock.module('@/i18n/locale', () => ({ applyRequestLocale: () => {} }))
void mock.module('@/components/page-hero', () => ({
    PageHero: ({ title }: { title: string }) => <h1>{title}</h1>,
}))
void mock.module('@/components/json-ld/json-ld', () => ({
    JsonLd: () => null,
}))

const { ServiceView } = await import('./_components/service')
const {
    default: ServicePage,
    generateMetadata,
    generateStaticParams,
} = await import('./page')

const render = async (service: string) =>
    renderToStaticMarkup(await ServiceView({ service }))

beforeEach(() => {
    current = doc()
    landing = undefined
})

describe('ServiceView', () => {
    test('renders title, intro paragraphs, section, labelled features and summary', async () => {
        const html = await render('grafik-tasarim')

        expect(html).toContain('CMS başlığı')
        expect(html).toContain('Alt başlık')
        expect(html).toContain('Birinci paragraf.')
        expect(html).toContain('İkinci paragraf.')
        expect(html).toContain('Gövde metni')
        expect(html).not.toContain('@@H@@')
        expect(html).toContain(
            '<strong class="text-brand font-bold">Etiket:</strong>'
        )
        expect(html).toContain('Özet cümlesi')
        expect(html).toContain('href="/iletisim"')
    })

    test('the IT services page uses the highlighted feature box and no quote button', async () => {
        const html = await render('bt-hizmetleri')

        expect(html).toContain('service.inShort')
        expect(html).not.toContain('href="/iletisim"')
        expect(html).not.toContain('picto.webp')
    })

    test('renders without a CMS document', async () => {
        current = undefined
        const html = await render('grafik-tasarim')

        expect(html).toContain('<h1>')
        expect(html).not.toContain('<ul')
    })
})

describe('generateMetadata', () => {
    const params = (service: string, locale = 'tr') =>
        Promise.resolve({ locale, service })

    test('builds the service metadata from the CMS document', async () => {
        const meta = await generateMetadata({
            params: params('grafik-tasarim'),
        })

        expect(meta.title).toBe('CMS başlığı')
        expect(meta.description).toBe('Alt başlık')
        expect(meta.openGraph?.locale).toBe('tr_TR')
    })

    test('uses the English Open Graph locale and caps the description', async () => {
        current = doc({ intro: 'x '.repeat(200), subtitle: '' })
        const meta = await generateMetadata({
            params: params('grafik-tasarim', 'en'),
        })

        expect(meta.openGraph?.locale).toBe('en_US')
        expect(meta.description).toHaveLength(155)
    })

    test('has no metadata for an unknown slug in a non-default locale', async () => {
        expect(
            await generateMetadata({ params: params('bilinmeyen', 'en') })
        ).toEqual({})
    })
})

describe('landing metadata', () => {
    test('uses the SEO fields of a landing page in the default locale', async () => {
        landing = {
            heroTitle: 'Hero',
            intro: 'Giriş',
            seoDescription: 'SEO açıklaması',
            seoTitle: 'SEO başlığı',
        }
        const meta = await generateMetadata({
            params: Promise.resolve({ locale: 'tr', service: 'ozel-sayfa' }),
        })

        expect(meta.title).toEqual({ absolute: 'SEO başlığı' })
        expect(meta.description).toBe('SEO açıklaması')
    })

    test('falls back to the hero title and the intro', async () => {
        landing = { heroTitle: 'Hero', intro: 'Giriş' }
        const meta = await generateMetadata({
            params: Promise.resolve({ locale: 'tr', service: 'ozel-sayfa' }),
        })

        expect(meta.title).toEqual({ absolute: 'Hero' })
        expect(meta.description).toBe('Giriş')
    })

    test('is empty when no landing page exists', async () => {
        expect(
            await generateMetadata({
                params: Promise.resolve({ locale: 'tr', service: 'yok' }),
            })
        ).toEqual({})
    })
})

describe('ServicePage', () => {
    const page = (service: string, locale = 'tr') =>
        ServicePage({ params: Promise.resolve({ locale, service }) })

    test('prerenders no paths', () => {
        expect(generateStaticParams()).toEqual([])
    })

    test('shows the service view for a known service', async () => {
        const element = (await page('grafik-tasarim')) as { type: unknown }
        expect(element.type).toBe(ServiceView)
    })

    test('shows a landing page for an unknown slug in the default locale', async () => {
        const element = (await page('ozel-sayfa')) as { type: unknown }
        expect(element.type).toBe(LandingView)
    })

    test('answers 404 for an unknown slug in another locale', async () => {
        await expect(page('ozel-sayfa', 'en')).rejects.toThrow()
    })
})
