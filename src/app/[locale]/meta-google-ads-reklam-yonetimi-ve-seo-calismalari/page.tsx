import type { Metadata } from 'next'

import type { Locale } from '@/i18n/routing'

import { applyRequestLocale } from '@/i18n/locale'
import { localizedAlternates } from '@/lib/seo/seo'

import AdsSeoView from './ads-seo-view'

export default async function AdsSeoPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    const l = locale as Locale
    applyRequestLocale(l)

    return <AdsSeoView />
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const l = locale as Locale
    const isTr = l === 'tr'

    return {
        alternates: localizedAlternates(
            l,
            '/meta-google-ads-reklam-yonetimi-ve-seo-calismalari'
        ),
        description: isTr
            ? 'Meta Ads, Google Ads reklam yönetimi ve SEO optimizasyonu ile dijital dünyada görünürlüğünüzü artırıyor, dönüşüm odaklı kampanyalarla satışlarınızı büyütüyoruz.'
            : 'We increase your digital visibility with Meta Ads, Google Ads management and SEO optimization, and grow your sales with conversion-focused campaigns.',
        title: isTr
            ? 'Google Ads, Meta Ads ve SEO Yönetimi'
            : 'Google Ads, Meta Ads & SEO Management',
    }
}
