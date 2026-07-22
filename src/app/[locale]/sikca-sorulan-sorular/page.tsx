import type { Metadata } from 'next'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'
import { FaqView } from '@/views/faq/faq'

export const dynamic = 'force-dynamic'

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
