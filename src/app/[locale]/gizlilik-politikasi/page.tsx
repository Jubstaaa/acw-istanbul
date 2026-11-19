import type { Metadata } from 'next'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import { PrivacyView } from '@/app/[locale]/gizlilik-politikasi/_components/privacy'
import type { Locale } from '@/i18n/routing'
import { content, pick } from '@/lib/content'
import { localizedAlternates } from '@/lib/seo'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const l = locale as Locale
    const t = await getTranslations({ locale: l, namespace: 'privacy' })
    return {
        alternates: localizedAlternates(l, '/gizlilik-politikasi'),
        robots: { follow: true, index: false },
        title: pick(content.privacy.title, l) || t('title'),
    }
}

export default async function PrivacyPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    setRequestLocale(locale as Locale)

    return <PrivacyView />
}
