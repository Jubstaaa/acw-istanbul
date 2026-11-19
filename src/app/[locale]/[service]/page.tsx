import type { Metadata } from 'next'

import { notFound } from 'next/navigation'

import { setRequestLocale } from 'next-intl/server'

import { LandingView } from '@/app/[locale]/[service]/_components/landing'
import { ServiceView } from '@/app/[locale]/[service]/_components/service'
import { type Locale, routing } from '@/i18n/routing'
import { getLandingBySlug, getLandings, getServiceBySlug } from '@/lib/cms'
import { blogAlternates, localizedAlternates, localizedPath } from '@/lib/seo'
import { serviceBySlug, services } from '@/lib/site-config'

export async function generateStaticParams() {
    const landings = await getLandings(routing.defaultLocale)
    return [
        ...routing.locales.flatMap(locale =>
            services.map(s => ({ locale, service: s.slug }))
        ),
        ...landings.map(l => ({
            locale: routing.defaultLocale,
            service: l.slug,
        })),
    ]
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; service: string }>
}): Promise<Metadata> {
    const { locale, service } = await params
    const l = locale as Locale

    const meta = serviceBySlug(service)
    if (meta) {
        const c = await getServiceBySlug(service, l)
        const title = c?.title || meta.title[l]
        const description = (c?.subtitle || c?.intro || '')
            .replace(/\s+/g, ' ')
            .slice(0, 155)
        return {
            alternates: localizedAlternates(l, `/${service}`),
            description,
            openGraph: {
                description,
                locale: l === 'en' ? 'en_US' : 'tr_TR',
                siteName: 'ACW İstanbul',
                title,
                url: localizedPath(l, `/${service}`),
            },
            title,
        }
    }

    if (l !== routing.defaultLocale) return {}

    const landing = await getLandingBySlug(service, l)
    if (!landing) return {}
    const description = (landing.seoDescription || landing.intro || '')
        .replace(/\s+/g, ' ')
        .slice(0, 155)
    const title = landing.seoTitle || landing.heroTitle
    return {
        alternates: blogAlternates(`/${service}`),
        description,
        openGraph: {
            description,
            locale: 'tr_TR',
            siteName: 'ACW İstanbul',
            title,
            url: localizedPath(l, `/${service}`),
        },
        title: { absolute: title },
    }
}

export default async function ServicePage({
    params,
}: {
    params: Promise<{ locale: string; service: string }>
}) {
    const { locale, service } = await params
    setRequestLocale(locale as Locale)

    if (serviceBySlug(service)) return <ServiceView service={service} />
    if (locale !== routing.defaultLocale) notFound()
    return <LandingView slug={service} />
}
