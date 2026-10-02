import type { Metadata } from 'next'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'
import { content, pickList } from '@/lib/content'
import { localizedAlternates } from '@/lib/seo'
import { AboutView } from '@/views/about/about'

// Build aşamasında statik prerender sorunlarını önlemek için dinamik yapıyoruz
export const dynamic = 'force-dynamic'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const l = locale as Locale
    const t = await getTranslations({ locale: l, namespace: 'about' })
    return {
        alternates: localizedAlternates(l, '/hakkimizda'),
        description: pickList(content.about.paragraphs, l)[0]?.slice(0, 155),
        title: t('pageTitle'),
    }
}

export default async function AboutPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    setRequestLocale(locale as Locale)

    return <AboutView />
}
