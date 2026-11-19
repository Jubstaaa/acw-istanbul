import type { Metadata } from 'next'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import { ContactView } from '@/app/[locale]/iletisim/_components/contact'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'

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

export default async function ContactPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    setRequestLocale(locale as Locale)

    return <ContactView locale={locale as Locale} />
}
