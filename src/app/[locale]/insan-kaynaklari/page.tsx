import type { Metadata } from 'next'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import { CareersView } from '@/app/[locale]/insan-kaynaklari/_components/careers'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'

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

export default async function CareersPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    setRequestLocale(locale as Locale)

    return <CareersView />
}
