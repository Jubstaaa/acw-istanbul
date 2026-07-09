import data from '@/content/site-content.json'
import type { Locale } from '@/i18n/routing'

interface L {
    tr: string
    en: string
}

export function pick(value: L | undefined, locale: Locale): string {
    if (!value) return ''
    return (locale === 'en' ? value.en : value.tr) || value.tr || value.en || ''
}

export function pickList(
    value: { tr: string[]; en: string[] } | undefined,
    locale: Locale
): string[] {
    if (!value) return []
    const primary = locale === 'en' ? value.en : value.tr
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
    features: { tr: string[]; en: string[] }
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
    about: { title: L; paragraphs: { tr: string[]; en: string[] } }
    services: ServiceContent[]
    team: { name: string; role: L; code: string }[]
    references: string[]
    faq: { q: L; a: L }[]
    whatWeDo: { title: L; desc: L }[]
    privacy: { title: L; html: L }
}

export function getServiceContent(slug: string) {
    return content.services.find((s) => s.slug === slug)
}

export function cleanFaqQuestion(q: string) {
    return q.replace(/^\s*\d+[.)]\s*/, '').trim()
}
