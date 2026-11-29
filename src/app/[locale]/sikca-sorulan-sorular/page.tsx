import type { Metadata } from 'next'

import { getTranslations } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'

import { FaqView } from '@/app/[locale]/sikca-sorulan-sorular/_components/faq'
import { applyRequestLocale } from '@/i18n/locale'
import { localizedAlternates } from '@/lib/seo/seo'

export default async function FaqPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    applyRequestLocale(locale)

    return <FaqView />
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const l = locale as Locale
    const t = await getTranslations({ locale: l, namespace: 'faq' })
    return {
        alternates: localizedAlternates(l, '/sikca-sorulan-sorular'),
        description: t('metaDescription'),
        title: t('pageTitle'),
    }
}
