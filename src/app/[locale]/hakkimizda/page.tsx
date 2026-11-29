import type { Metadata } from 'next'

import { getTranslations } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'

import { AboutView } from '@/app/[locale]/hakkimizda/_components/about'
import { applyRequestLocale } from '@/i18n/locale'
import { content, pickList } from '@/lib/content'
import { localizedAlternates } from '@/lib/seo/seo'

export default async function AboutPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    applyRequestLocale(locale)

    return <AboutView />
}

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
