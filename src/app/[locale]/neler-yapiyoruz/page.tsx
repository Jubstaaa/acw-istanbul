import type { Metadata } from 'next'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'
import { getReferences } from '@/lib/cms'
import { content, pick } from '@/lib/content'
import { localizedAlternates } from '@/lib/seo'
import WhatWeDoView from '@/views/what-we-do/what-we-do'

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
    const l = locale as Locale
    setRequestLocale(l)

    const rawReferences = await getReferences(l)

    // Hem href hem de src alanlarındaki null değerlerini undefined'a çeviriyoruz
    const references = rawReferences.map(ref => ({
        ...ref,
        href: ref.href ?? undefined,
        src: ref.src ?? undefined,
    }))

    return <WhatWeDoView references={references} />
}
