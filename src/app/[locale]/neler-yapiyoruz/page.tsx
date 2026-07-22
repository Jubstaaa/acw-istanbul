import type { Metadata } from 'next'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'
import { content, pick } from '@/lib/content'
import { localizedAlternates } from '@/lib/seo'
import { WhatWeDoView } from '@/views/what-we-do/what-we-do'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const l = locale as Locale
    const t = await getTranslations({ locale: l, namespace: 'whatWeDo' })
    return {
        alternates: localizedAlternates(l, '/neler-yapiyoruz'),
        description: pick(content.home.whatWeDoIntro, l)
            .replace(/\s+/g, ' ')
            .slice(0, 155),
        title: t('pageTitle'),
    }
}

export default async function WhatWeDoPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    setRequestLocale(locale as Locale)

    return <WhatWeDoView />
}
