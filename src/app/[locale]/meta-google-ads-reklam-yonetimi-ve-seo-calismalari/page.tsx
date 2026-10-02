import type { Metadata } from 'next'

import { setRequestLocale } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'

import AdsSeoView from './ads-seo-view'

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
        alternates: localizedAlternates(l, '/ads-ve-seo'),
        description: isTr
            ? 'Meta Ads, Google Ads reklam yönetimi ve SEO optimizasyonu ile dijital dünyada görünürlüğünüzü artırıyor, dönüşüm odaklı kampanyalarla satışlarınızı büyütüyoruz.'
            : 'We increase your digital visibility with Meta Ads, Google Ads management and SEO optimization, and grow your sales with conversion-focused campaigns.',
        title: isTr
            ? 'Google Ads, Meta Ads ve SEO Yönetimi'
            : 'Google Ads, Meta Ads & SEO Management',
    }
}

export default async function AdsSeoPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    const l = locale as Locale
    setRequestLocale(l)

    return <AdsSeoView />
}
