import type { Metadata } from 'next'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import { FaqView } from '@/app/[locale]/sikca-sorulan-sorular/_components/faq'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'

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

export default async function FaqPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    setRequestLocale(locale as Locale)

    return <FaqView />
}
