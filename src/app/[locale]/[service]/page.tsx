import type { Metadata } from 'next'

import { notFound } from 'next/navigation'

import { LandingView } from '@/app/[locale]/[service]/_components/landing'
import { ServiceView } from '@/app/[locale]/[service]/_components/service'
import { serviceBySlug } from '@/content/site-config'
import { applyRequestLocale } from '@/i18n/locale'
import { type Locale, routing } from '@/i18n/routing'
import { getLandingBySlug, getServiceBySlug } from '@/lib/cms/cms'
import {
    blogAlternates,
    localizedAlternates,
    localizedPath,
} from '@/lib/seo/seo'

const squash = (text: string, max: number) =>
    text.replaceAll(/\s+/g, ' ').slice(0, max)

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; service: string }>
}): Promise<Metadata> {
    const { locale, service } = await params
    const l = locale as Locale

    const meta = serviceBySlug(service)
    if (meta) return serviceMetadata(service, l, meta.title[l])
    if (l !== routing.defaultLocale) return {}
    return landingMetadata(service, l)
}

export function generateStaticParams() {
    return []
}

export default async function ServicePage({
    params,
}: {
    params: Promise<{ locale: string; service: string }>
}) {
    const { locale, service } = await params
    applyRequestLocale(locale)

    if (serviceBySlug(service)) return <ServiceView service={service} />
    if (locale !== routing.defaultLocale) notFound()
    return <LandingView slug={service} />
}

async function landingMetadata(slug: string, locale: Locale) {
    const landing = await getLandingBySlug(slug, locale)
    if (!landing) return {}

    const description = squash(
        landing.seoDescription || landing.intro || '',
        155
    )
    const title = landing.seoTitle || landing.heroTitle
    return {
        alternates: blogAlternates(`/${slug}`),
        description,
        openGraph: {
            description,
            locale: 'tr_TR',
            siteName: 'ACW İstanbul',
            title,
            url: localizedPath(locale, `/${slug}`),
        },
        title: { absolute: title },
    }
}

async function serviceMetadata(
    slug: string,
    locale: Locale,
    fallbackTitle: string
) {
    const c = await getServiceBySlug(slug, locale)
    const title = c?.title || fallbackTitle
    const description = squash(c?.subtitle || c?.intro || '', 155)
    return {
        alternates: localizedAlternates(locale, `/${slug}`),
        description,
        openGraph: {
            description,
            locale: locale === 'en' ? 'en_US' : 'tr_TR',
            siteName: 'ACW İstanbul',
            title,
            url: localizedPath(locale, `/${slug}`),
        },
        title,
    }
}
