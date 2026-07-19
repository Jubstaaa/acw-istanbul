import data from '@/content/site-content.json'
import type { Locale } from '@/i18n/routing'

interface L {
    en: string
    tr: string
}

interface LList {
    en: string[]
    tr: string[]
}

export function pick(value: L | undefined, locale: Locale): string {
    if (!value) return ''
    return value[locale] || value.tr || value.en || ''
}

export function pickList(value: LList | undefined, locale: Locale): string[] {
    if (!value) return []
    const primary = value[locale]
    if (primary && primary.length) return primary
    return value.tr?.length ? value.tr : value.en || []
}

export interface ServiceContent {
    enSlug?: string
    features: LList
    intro: L
    sections: { body: L; heading: L }[]
    slug: string
    subtitle: L
    // Legacy italic "Özetle: …" line rendered after the feature list
    // (grafik-tasarim only on the old site).
    summary?: L
    title: L
}

export const content = data as unknown as {
    about: { badge: L; paragraphs: LList; title: L }
    faq: { a: L; q: L }[]
    home: {
        heroSubtitle: L
        heroTitle: L
        philosophyAuthor: string
        philosophyQuote: L
        whatWeDoIntro: L
        whoWeAre: L
    }
    privacy: { html: L; title: L }
    references: string[]
    services: ServiceContent[]
    team: { code: string; name: string; role: L }[]
    whatWeDo: { desc: L; title: L }[]
}

// Legacy `#neler-yapiyoruz` copy bolds two lines instead of one in some
// paragraphs (e.g. "Kurumsal kimlik mi lazım? / Ürün lansmanı mı?"). Index
// matches the paragraph order in `home.whatWeDoIntro` after the leading
// subtitle line is split off.
export const whatWeDoLeadLines: number[][] = [
    [],
    [],
    [0, 1],
    [0],
    [0],
    [],
    [],
    [0, 3],
]

export function whatWeDoIntroParagraphs(locale: Locale): string[] {
    return pick(content.home.whatWeDoIntro, locale).split('\n\n')
}

export function getServiceContent(slug: string) {
    return content.services.find(s => s.slug === slug)
}

export function cleanFaqQuestion(q: string) {
    return q.replace(/^\s*\d+[.)]\s*/, '').trim()
}
