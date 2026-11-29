import type { Metadata } from 'next'

import type { Locale } from '@/i18n/routing'

import { applyRequestLocale } from '@/i18n/locale'
import { localizedAlternates } from '@/lib/seo/seo'

import SosyalMedyaYonetimiView from './sosyal-medya-yonetimi-view'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const l = locale as Locale
    const isTr = l === 'tr'

    return {
        alternates: localizedAlternates(l, '/sosyal-medya-yonetimi'),
        description: isTr
            ? 'Sosyal medya yönetimi, içerik üretimi, profesyonel tasarım ve hedef odaklı reklam kampanyaları ile dijital varlığınızı güçlendiriyoruz.'
            : 'We strengthen your digital presence with social media management, content creation, professional design and targeted advertising campaigns.',
        title: isTr
            ? 'Sosyal Medya Yönetimi ve Danışmanlığı'
            : 'Social Media Management & Consulting',
    }
}

export default async function SosyalMedyaYonetimiPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    const l = locale as Locale
    applyRequestLocale(l)

    return <SosyalMedyaYonetimiView />
}
