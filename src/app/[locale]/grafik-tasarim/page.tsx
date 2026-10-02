import type { Metadata } from 'next'

import { setRequestLocale } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'

import GrafikTasarimView from './grafik-tasarim-view'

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
        alternates: localizedAlternates(l, '/grafik-tasarim'),
        description: isTr
            ? 'Logo tasarımı, kurumsal kimlik, katalog ve broşür, sosyal medya tasarımları ve ambalaj çözümleri ile markanıza değer katıyoruz.'
            : 'We add value to your brand with logo design, corporate identity, catalog & brochure, social media designs and packaging solutions.',
        title: isTr
            ? 'Profesyonel Grafik Tasarım Hizmetleri'
            : 'Professional Graphic Design Services',
    }
}

export default async function GrafikTasarimPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    const l = locale as Locale
    setRequestLocale(l)

    return <GrafikTasarimView />
}
