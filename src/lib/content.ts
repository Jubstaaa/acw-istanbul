import data from '@/content/site-content.json'
import type { Locale } from '@/i18n/routing'

interface L {
    tr: string
    en: string
}

interface LList {
    tr: string[]
    en: string[]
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
    slug: string
    enSlug?: string
    title: L
    subtitle: L
    intro: L
    sections: { heading: L; body: L }[]
    features: LList
    // Legacy italic "Özetle: …" line rendered after the feature list
    // (grafik-tasarim only on the old site).
    summary?: L
}

export const content = data as unknown as {
    home: {
        heroTitle: L
        heroSubtitle: L
        philosophyQuote: L
        philosophyAuthor: string
        whoWeAre: L
        whatWeDoIntro: L
    }
    about: { title: L; paragraphs: LList; badge: L }
    services: ServiceContent[]
    team: { name: string; role: L; code: string }[]
    references: string[]
    faq: { q: L; a: L }[]
    whatWeDo: { title: L; desc: L }[]
    privacy: { title: L; html: L }
}

// Legacy `#neler-yapiyoruz` copy bolds two lines instead of one in some
// paragraphs (e.g. "Kurumsal kimlik mi lazım? / Ürün lansmanı mı?"). Index
// matches the paragraph order in `home.whatWeDoIntro` after the leading
// subtitle line is split off.
export const whatWeDoLeadLines: number[][] = [[], [], [0, 1], [0], [0], [], [], [0, 3]]

export function whatWeDoIntroParagraphs(locale: Locale): string[] {
    return pick(content.home.whatWeDoIntro, locale).split('\n\n')
}

export function getServiceContent(slug: string) {
    return content.services.find((s) => s.slug === slug)
}

export function cleanFaqQuestion(q: string) {
    return q.replace(/^\s*\d+[.)]\s*/, '').trim()
}
