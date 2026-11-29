import type { Metadata } from 'next'

import { getTranslations } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'

import { ContactView } from '@/app/[locale]/iletisim/_components/contact'
import { applyRequestLocale } from '@/i18n/locale'
import { localizedAlternates } from '@/lib/seo/seo'

export default async function ContactPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    applyRequestLocale(locale)

    return <ContactView locale={locale as Locale} />
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const l = locale as Locale
    const t = await getTranslations({ locale: l, namespace: 'contact' })
    return {
        alternates: localizedAlternates(l, '/iletisim'),
        description: t('metaDescription'),
        title: t('title'),
    }
}
