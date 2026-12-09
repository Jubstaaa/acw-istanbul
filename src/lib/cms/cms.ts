import config from '@payload-config'
import { hasLocale } from 'next-intl'
import { unstable_cache } from 'next/cache'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'

import { type Locale, routing } from '@/i18n/routing'
import { mediaPath } from '@/lib/blog/blog.utils'
import { CMS_TAGS, type CmsTag } from '@/lib/cms/revalidate'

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

export interface ReferenceCms {
    href: null | string
    name: string
    src: null | string
}

export interface ServiceCms {
    features: string[]
    intro: string
    listIcon: string
    picto: null | string
    sections: { body: string; heading: string }[]
    slug: string
    subtitle: string
    summary: string
    title: string
}

export interface TeamMemberCms {
    bio: string
    code: string
    name: string
    photo: null | string
    role: string
}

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
        const payload = await getPayload({ config })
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
        const payload = await getPayload({ config })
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
        const payload = await getPayload({ config })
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
        const payload = await getPayload({ config })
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
        const payload = await getPayload({ config })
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

interface SocialLinkCms {
    icon: null | string
    label: string
    url: string
}

export const getSiteSettings = cachedRead(
    'cms-site-settings',
    CMS_TAGS.siteSettings,
    async (): Promise<SiteSettings> => {
        const payload = await getPayload({ config })
        const g = await payload.findGlobal({
            depth: 1,
            slug: 'site-settings',
        })
        const contact: Partial<typeof g.contact> = g.contact

        return {
            contact: {
                address: contact.address ?? '',
                email: contact.email ?? '',
                mapEmbedUrl: contact.mapEmbedUrl ?? '',
                mapLat: contact.mapLat ?? 0,
                mapLng: contact.mapLng ?? 0,
                mapUrl: contact.mapUrl ?? '',
                phones: (contact.phones ?? [])
                    .map(p => p.number)
                    .filter(Boolean),
                whatsapp: contact.whatsapp ?? '',
            },
            socials: (g.socials ?? [])
                .map(s => ({
                    icon: mediaPath(s.icon),
                    label: s.label,
                    url: s.url,
                }))
                .filter(s => s.url && s.icon),
        }
    }
)
