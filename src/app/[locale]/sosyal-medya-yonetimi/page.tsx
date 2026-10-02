import type { Metadata } from 'next'

import { setRequestLocale } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'

import SosyalMedyaYonetimiView from './sosyal-medya-yonetimi-view'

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
    setRequestLocale(l)

    return <SosyalMedyaYonetimiView />
}
