import type { Metadata } from 'next'

import { setRequestLocale } from 'next-intl/server'

import { type Locale, routing } from '@/i18n/routing'
import { getServiceContent, pick } from '@/lib/content'
import { localizedAlternates, localizedPath } from '@/lib/seo'
import { serviceBySlug, services } from '@/lib/site-config'
import { ServiceView } from '@/views/service/service'

export function generateStaticParams() {
    return routing.locales.flatMap(locale =>
        services.map(s => ({ locale, service: s.slug }))
    )
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; service: string }>
}): Promise<Metadata> {
    const { locale, service } = await params
    const meta = serviceBySlug(service)
    const c = getServiceContent(service)
    if (!meta) return {}
    const l = locale as Locale
    const title = pick(c?.title, l) || meta.title[l]
    const description = (pick(c?.subtitle, l) || pick(c?.intro, l))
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

export default async function ServicePage({
    params,
}: {
    params: Promise<{ locale: string; service: string }>
}) {
    const { locale, service } = await params
    setRequestLocale(locale as Locale)

    return <ServiceView service={service} />
}
