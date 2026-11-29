import type { Metadata } from 'next'

import { getTranslations } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'

import { TeamView } from '@/app/[locale]/ekip/_components/team'
import { applyRequestLocale } from '@/i18n/locale'
import { localizedAlternates } from '@/lib/seo/seo'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const l = locale as Locale
    const t = await getTranslations({ locale: l, namespace: 'team' })
    return {
        alternates: localizedAlternates(l, '/ekip'),
        description: t('metaDescription'),
        title: t('pageTitle'),
    }
}

export default async function TeamPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    applyRequestLocale(locale)

    return <TeamView />
}
