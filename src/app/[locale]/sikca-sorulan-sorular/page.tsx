import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { cleanFaqQuestion, content, pick } from '@/lib/content'
import { PageHero } from '@/components/layout/page-hero'
import { FaqAccordion } from '@/components/sections/faq-accordion'
import { CTA } from '@/components/sections/cta'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    return {
        title: locale === 'en' ? 'FAQ' : 'Sıkça Sorulan Sorular',
        description:
            locale === 'en'
                ? 'Frequently asked questions about ACW İstanbul.'
                : 'ACW İstanbul hakkında sıkça sorulan sorular.',
        alternates: { canonical: '/sikca-sorulan-sorular' },
    }
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)

    const items = content.faq
        .map((f) => ({ q: cleanFaqQuestion(pick(f.q, locale)), a: pick(f.a, locale) }))
        .filter((f) => f.q && f.a)

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <PageHero
                kicker="S.S.S."
                title={locale === 'tr' ? 'Sıkça Sorulan Sorular' : 'Frequently Asked Questions'}
            />
            <section className="container-x py-20 md:py-28">
                <div className="mx-auto max-w-3xl">
                    <FaqAccordion items={items} />
                </div>
            </section>
            <CTA locale={locale} />
        </>
    )
}
