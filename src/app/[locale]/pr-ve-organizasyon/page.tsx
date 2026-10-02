import type { Metadata } from 'next'

import { setRequestLocale } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'

import PrOrganizasyonView from './pr-organizasyon-view'

// Build aşamasında statik prerender hatasını önlemek için dinamik yapıyoruz
export const dynamic = 'force-dynamic'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const l = locale as Locale
    const isTr = l === 'tr'

    return {
        alternates: localizedAlternates(l, '/pr-organizasyon'),
        description: isTr
            ? 'Kurumsal etkinlikler, marka lansmanları, basın toplantıları ve stratejik PR yönetimi ile markanızın itibarını güçlendiriyor, unutulmaz organizasyonlara imza atıyoruz.'
            : 'We strengthen your brand reputation and create unforgettable events with corporate gatherings, brand launches, press conferences, and strategic PR management.',
        title: isTr
            ? 'PR ve Kurumsal Etkinlik Organizasyonu'
            : 'PR & Corporate Event Organization',
    }
}

export default async function PrOrganizasyonPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    const l = locale as Locale
    setRequestLocale(l)

    return <PrOrganizasyonView />
}
