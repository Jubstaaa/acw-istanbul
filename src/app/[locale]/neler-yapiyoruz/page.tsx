import type { Metadata } from 'next'

import { setRequestLocale } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'
import { getReferences } from '@/lib/cms'
import { localizedAlternates } from '@/lib/seo'
import WhatWeDoView from '@/views/what-we-do/what-we-do'

// Build aşamasında veritabanı bağlantı zorunluluğunu aşmak için dinamik yapıyoruz
export const dynamic = 'force-dynamic'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const l = locale as Locale

    const isTr = l === 'tr'

    return {
        alternates: localizedAlternates(l, '/neler-yapiyoruz'),
        description: isTr
            ? 'Sosyal medya yönetimi, Google ve Meta Ads, SEO, web tasarım ve yazılım, kreatif tasarım, video prodüksiyon, yapay zekâ ve marka yönetimini tek strateji altında birleştiriyoruz.'
            : 'We combine social media management, Google & Meta Ads, SEO, web design & development, creative design, video production, AI and brand management under a single strategy.',
        title: isTr
            ? 'Reklam Ajansı Hizmetleri | Neler Yapıyoruz | ACW İstanbul'
            : 'Advertising Agency Services | What We Do | ACW İstanbul',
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
