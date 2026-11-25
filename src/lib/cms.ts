import { cache } from 'react'

import { unstable_cache } from 'next/cache'
import { notFound } from 'next/navigation'

import config from '@payload-config'
import { hasLocale } from 'next-intl'
import { getPayload } from 'payload'

import { type Locale, routing } from '@/i18n/routing'
import { mediaPath } from '@/lib/blog/blog.utils'
import { CMS_TAGS, type CmsTag } from '@/lib/cms-cache'

export interface TeamMemberCms {
    bio: string
    code: string
    name: string
    photo: string | null
    role: string
}

export interface ReferenceCms {
    href: string | null
    name: string
    src: string | null
}

export interface ServiceCms {
    features: string[]
    intro: string
    listIcon: string
    picto: string | null
    sections: { body: string; heading: string }[]
    slug: string
    subtitle: string
    summary: string
    title: string
}

export interface FaqItemCms {
    a: string
    q: string
}

export interface LandingCms {
    heroTitle: string
    intro: string
    motto: string
    sections: { body: string; heading: string }[]
    seoDescription: string
    seoTitle: string
    slogan: string
    slug: string
}

let cached: Awaited<ReturnType<typeof getPayload>> | null = null
async function db() {
    return (cached ??= await getPayload({ config }))
}

// Cached across requests under the tag the source's hook expires, so a page
// that read it is re-rendered after an edit, and deduplicated within one render.
// The locale is checked first: a dotted first segment skips the proxy and
// reaches [locale] unvalidated, and every distinct string would otherwise be
// stored as its own cache entry.
function cachedRead<Args extends [] | [Locale], Result>(
    key: string,
    tag: CmsTag,
    read: (...args: Args) => Promise<Result>
) {
    const cached = cache(unstable_cache(read, [key], { tags: [tag] }))
    return async (...args: Args): Promise<Result> => {
        const [locale] = args
        if (locale !== undefined && !hasLocale(routing.locales, locale)) {
            notFound()
        }
        return cached(...args)
    }
}

export const getTeam = cachedRead(
    'cms-team',
    CMS_TAGS.team,
    async (locale: Locale): Promise<TeamMemberCms[]> => {
        const payload = await db()
        const res = await payload.find({
            collection: 'team',
            depth: 1,
            limit: 1000,
            locale,
            pagination: false,
            sort: 'order',
        })
        return res.docs.map(d => ({
            bio: d.bio ?? '',
            code: d.code ?? '',
            name: d.name,
            photo: mediaPath(d.photo),
            role: d.role ?? '',
        }))
    }
)

export const getReferences = cachedRead(
    'cms-references',
    CMS_TAGS.references,
    async (locale: Locale): Promise<ReferenceCms[]> => {
        const payload = await db()
        const res = await payload.find({
            collection: 'references',
            depth: 1,
            limit: 1000,
            locale,
            pagination: false,
            sort: 'order',
        })
        return res.docs.map(d => ({
            href: d.href ?? null,
            name: d.name,
            src: mediaPath(d.logo),
        }))
    }
)

export const getServices = cachedRead(
    'cms-services',
    CMS_TAGS.services,
    async (locale: Locale): Promise<ServiceCms[]> => {
        const payload = await db()
        const res = await payload.find({
            collection: 'services',
            depth: 1,
            limit: 1000,
            locale,
            pagination: false,
            sort: 'order',
        })
        return res.docs.map(d => ({
            features: (d.features ?? []).map(f => f.item ?? '').filter(Boolean),
            intro: d.intro ?? '',
            listIcon: d.listIcon ?? '',
            picto: mediaPath(d.picto),
            sections: (d.sections ?? [])
                .map(s => ({ body: s.body ?? '', heading: s.heading ?? '' }))
                .filter(s => s.body || s.heading),
            slug: d.slug,
            subtitle: d.subtitle ?? '',
            summary: d.summary ?? '',
            title: d.title,
        }))
    }
)

export async function getServiceBySlug(
    slug: string,
    locale: Locale
): Promise<ServiceCms | undefined> {
    return (await getServices(locale)).find(s => s.slug === slug)
}

export const getLandings = cachedRead(
    'cms-landings',
    CMS_TAGS.landings,
    async (locale: Locale): Promise<LandingCms[]> => {
        const payload = await db()
        const res = await payload.find({
            collection: 'landings',
            depth: 0,
            limit: 1000,
            locale,
            pagination: false,
            sort: 'order',
        })
        return res.docs.map(d => ({
            heroTitle: d.heroTitle,
            intro: d.intro ?? '',
            motto: d.motto ?? '',
            sections: (d.sections ?? [])
                .map(s => ({ body: s.body ?? '', heading: s.heading ?? '' }))
                .filter(s => s.body || s.heading),
            seoDescription: d.seoDescription ?? '',
            seoTitle: d.seoTitle ?? '',
            slogan: d.slogan ?? '',
            slug: d.slug,
        }))
    }
)

export async function getLandingBySlug(
    slug: string,
    locale: Locale
): Promise<LandingCms | undefined> {
    return (await getLandings(locale)).find(l => l.slug === slug)
}

export const getFaq = cachedRead(
    'cms-faq',
    CMS_TAGS.faq,
    async (locale: Locale): Promise<FaqItemCms[]> => {
        const payload = await db()
        const res = await payload.find({
            collection: 'faq',
            depth: 0,
            limit: 1000,
            locale,
            pagination: false,
            sort: 'order',
        })
        return res.docs
            .map(d => ({
                a: d.answer,
                q: d.question,
            }))
            .filter(f => f.q && f.a)
    }
)

interface SocialLinkCms {
    icon: string | null
    label: string
    url: string
}

export interface SiteSettings {
    contact: {
        address: string
        email: string
        mapEmbedUrl: string
        mapLat: number
        mapLng: number
        mapUrl: string
        phones: string[]
        whatsapp: string
    }
    socials: SocialLinkCms[]
}

export const getSiteSettings = cachedRead(
    'cms-site-settings',
    CMS_TAGS.siteSettings,
    async (): Promise<SiteSettings> => {
        const payload = await db()
        const g = await payload.findGlobal({
            depth: 1,
            slug: 'site-settings',
        })
        // Fallback YOK — DB'de ne varsa o. Boş/eksik alan frontend'de render
        // edilmez; müşteri panelden ekler/çıkarır, ikonu da kendi yükler.
        return {
            contact: {
                address: g.contact?.address ?? '',
                email: g.contact?.email ?? '',
                mapEmbedUrl: g.contact?.mapEmbedUrl ?? '',
                mapLat: g.contact?.mapLat ?? 0,
                mapLng: g.contact?.mapLng ?? 0,
                mapUrl: g.contact?.mapUrl ?? '',
                phones: (g.contact?.phones ?? [])
                    .map(p => p.number ?? '')
                    .filter(Boolean),
                whatsapp: g.contact?.whatsapp ?? '',
            },
            socials: (g.socials ?? [])
                .map(s => ({
                    icon: mediaPath(s.icon),
                    label: s.label ?? '',
                    url: s.url ?? '',
                }))
                .filter(s => s.url && s.icon),
        }
    }
)
