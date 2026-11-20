import type { Metadata } from 'next'

import { setRequestLocale } from 'next-intl/server'

import { brandLogos } from '@/app/[locale]/neler-yapiyoruz/_components/brand-order'
import { BrandsCarousel } from '@/app/[locale]/neler-yapiyoruz/_components/brands-carousel'
import { CaseStudies } from '@/app/[locale]/neler-yapiyoruz/_components/case-studies'
import { ClosingCta } from '@/app/[locale]/neler-yapiyoruz/_components/closing-cta'
import { Hero } from '@/app/[locale]/neler-yapiyoruz/_components/hero'
import { Services } from '@/app/[locale]/neler-yapiyoruz/_components/services'
import { Testimonials } from '@/app/[locale]/neler-yapiyoruz/_components/testimonials'
import { WhyAcw } from '@/app/[locale]/neler-yapiyoruz/_components/why-acw'
import { Workflow } from '@/app/[locale]/neler-yapiyoruz/_components/workflow'
import { Works } from '@/app/[locale]/neler-yapiyoruz/_components/works'
import { ContactSection } from '@/components/contact-section/contact-section'
import type { Locale } from '@/i18n/routing'
import { getReferences } from '@/lib/cms'
import { localizedAlternates } from '@/lib/seo'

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

    const isTr = l === 'tr'
    const references = await getReferences(l)
    if (references.length === 0) {
        // The featured brands stand in for an empty table, which would otherwise
        // look exactly like a healthy page (wrong database, failed restore).
        console.error(
            JSON.stringify({
                event: 'references.empty',
                path: '/neler-yapiyoruz',
            })
        )
    }
    const brands = brandLogos(
        references.map(ref => ({
            href: ref.href ?? undefined,
            name: ref.name,
            src: ref.src ?? undefined,
        }))
    )

    return (
        <div className="w-full bg-[#0d0d0d] font-sans text-white">
            <Hero isTr={isTr} />
            <BrandsCarousel
                brands={brands}
                title={isTr ? 'BİZE GÜVENEN MARKALAR' : 'BRANDS TRUSTING US'}
            />
            <Services isTr={isTr} />
            <WhyAcw isTr={isTr} />
            <Works isTr={isTr} />
            <CaseStudies isTr={isTr} />
            <Workflow isTr={isTr} />
            <Testimonials isTr={isTr} />
            <ContactSection headingLevel="h2" locale={l} />
            <ClosingCta isTr={isTr} />
        </div>
    )
}
