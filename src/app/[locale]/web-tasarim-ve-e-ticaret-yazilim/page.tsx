import type { Metadata } from 'next'

import { setRequestLocale } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'

import WebYazilimView from './web-yazilim-view'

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
        alternates: localizedAlternates(l, '/web-yazilim'),
        description: isTr
            ? 'Kurumsal web sitesi, e-ticaret çözümleri, özel yazılım, landing page ve UI/UX tasarımı ile dijital dünyada güçlü bir altyapı kuruyoruz.'
            : 'We build a strong infrastructure in the digital world with corporate websites, e-commerce solutions, custom software, landing pages and UI/UX design.',
        title: isTr
            ? 'Web Tasarım ve Yazılım Çözümleri'
            : 'Web Design & Software Solutions',
    }
}

export default async function WebYazilimPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    const l = locale as Locale
    setRequestLocale(l)

    return <WebYazilimView />
}
