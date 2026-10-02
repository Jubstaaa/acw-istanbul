import type { Metadata } from 'next'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'
import { ReferencesView } from '@/views/references/references'

// Build aşamasında statik prerender sorunlarını önlemek için dinamik yapıyoruz
export const dynamic = 'force-dynamic'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const l = locale as Locale
    const t = await getTranslations({ locale: l, namespace: 'references' })
    return {
        alternates: localizedAlternates(l, '/referanslar'),
        description: t('metaDescription'),
        title: t('pageTitle'),
    }
}

export default async function ReferencesPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    setRequestLocale(locale as Locale)

    return <ReferencesView />
}
