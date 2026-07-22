import { cache } from 'react'

import { getPayload } from 'payload'

import config from '@payload-config'

import type { Locale } from '@/i18n/routing'

import { mediaPath } from './blog.utils'
import { safeQuery } from './safe-query'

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

export const getTeam = cache(
    async (locale: Locale): Promise<TeamMemberCms[]> =>
        safeQuery(async () => {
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
                bio: (d.bio as string) ?? '',
                code: (d.code as string) ?? '',
                name: d.name as string,
                photo: mediaPath(d.photo as never),
                role: (d.role as string) ?? '',
            }))
        }, [])
)

export const getReferences = cache(
    async (locale: Locale): Promise<ReferenceCms[]> =>
        safeQuery(async () => {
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
                href: (d.href as string) ?? null,
                name: d.name as string,
                src: mediaPath(d.logo as never),
            }))
        }, [])
)

export const getServices = cache(
    async (locale: Locale): Promise<ServiceCms[]> =>
        safeQuery(async () => {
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
                features: ((d.features as { item?: string }[]) ?? [])
                    .map(f => f.item ?? '')
                    .filter(Boolean),
                intro: (d.intro as string) ?? '',
                listIcon: (d.listIcon as string) ?? '',
                picto: mediaPath(d.picto as never),
                sections: (
                    (d.sections as { body?: string; heading?: string }[]) ??
                    []
                )
                    .map(s => ({
                        body: s.body ?? '',
                        heading: s.heading ?? '',
                    }))
                    .filter(s => s.body || s.heading),
                slug: d.slug as string,
                subtitle: (d.subtitle as string) ?? '',
                summary: (d.summary as string) ?? '',
                title: (d.title as string) ?? '',
            }))
        }, [])
)

export async function getServiceBySlug(
    slug: string,
    locale: Locale
): Promise<ServiceCms | undefined> {
    return (await getServices(locale)).find(s => s.slug === slug)
}

export const getLandings = cache(
    async (locale: Locale): Promise<LandingCms[]> =>
        safeQuery(async () => {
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
                heroTitle: (d.heroTitle as string) ?? '',
                intro: (d.intro as string) ?? '',
                motto: (d.motto as string) ?? '',
                sections: (
                    (d.sections as { body?: string; heading?: string }[]) ??
                    []
                )
                    .map(s => ({
                        body: s.body ?? '',
                        heading: s.heading ?? '',
                    }))
                    .filter(s => s.body || s.heading),
                seoDescription: (d.seoDescription as string) ?? '',
                seoTitle: (d.seoTitle as string) ?? '',
                slogan: (d.slogan as string) ?? '',
                slug: d.slug as string,
            }))
        }, [])
)

export async function getLandingBySlug(
    slug: string,
    locale: Locale
): Promise<LandingCms | undefined> {
    return (await getLandings(locale)).find(l => l.slug === slug)
}

export const getFaq = cache(async (locale: Locale): Promise<FaqItemCms[]> =>
    safeQuery(async () => {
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
                a: (d.answer as string) ?? '',
                q: (d.question as string) ?? '',
            }))
            .filter(f => f.q && f.a)
    }, [])
)

export interface SocialLinkCms {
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

const emptySiteSettings: SiteSettings = {
    contact: {
        address: '',
        email: '',
        mapEmbedUrl: '',
        mapLat: 0,
        mapLng: 0,
        mapUrl: '',
        phones: [],
        whatsapp: '',
    },
    socials: [],
}

export const getSiteSettings = cache(async (): Promise<SiteSettings> =>
    safeQuery(async () => {
        const payload = await db()
        const g = (await payload.findGlobal({
            depth: 1,
            slug: 'site-settings',
        })) as {
            contact?: {
                address?: string
                email?: string
                mapEmbedUrl?: string
                mapLat?: number
                mapLng?: number
                mapUrl?: string
                phones?: { number?: string }[]
                whatsapp?: string
            }
            socials?: { icon?: unknown; label?: string; url?: string }[]
        }
        // Fallback YOK — DB'de ne varsa o. Boş/eksik alan frontend'de render
        // edilmez; müşteri panelden ekler/çıkarır, ikonu da kendi yükler.
        return {
            contact: {
                address: g?.contact?.address ?? '',
                email: g?.contact?.email ?? '',
                mapEmbedUrl: g?.contact?.mapEmbedUrl ?? '',
                mapLat: g?.contact?.mapLat ?? 0,
                mapLng: g?.contact?.mapLng ?? 0,
                mapUrl: g?.contact?.mapUrl ?? '',
                phones: (g?.contact?.phones ?? [])
                    .map(p => p.number ?? '')
                    .filter(Boolean),
                whatsapp: g?.contact?.whatsapp ?? '',
            },
            socials: (g?.socials ?? [])
                .map(s => ({
                    icon: mediaPath(s.icon as never),
                    label: s.label ?? '',
                    url: s.url ?? '',
                }))
                .filter(s => s.url && s.icon),
        }
    }, emptySiteSettings)
)
