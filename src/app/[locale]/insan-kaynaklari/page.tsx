import type { Metadata } from 'next'

import { getTranslations } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'

import { CareersView } from '@/app/[locale]/insan-kaynaklari/_components/careers'
import { applyRequestLocale } from '@/i18n/locale'
import { localizedAlternates } from '@/lib/seo/seo'

export default async function CareersPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    applyRequestLocale(locale)

    return <CareersView />
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const l = locale as Locale
    const t = await getTranslations({ locale: l, namespace: 'careers' })
    return {
        alternates: localizedAlternates(l, '/insan-kaynaklari'),
        description: t('metaDescription'),
        title: t('title'),
    }
}
