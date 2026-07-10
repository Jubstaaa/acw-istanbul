import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'
import { breadcrumbSchema, faqPageSchema } from '@/lib/schema'
import { cleanFaqQuestion, content, pick } from '@/lib/content'
import { JsonLd } from '@/components/seo/json-ld'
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
        alternates: localizedAlternates(locale as Locale, '/sikca-sorulan-sorular'),
    }
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)

    const items = content.faq
        .map((f) => ({ q: cleanFaqQuestion(pick(f.q, locale)), a: pick(f.a, locale) }))
        .filter((f) => f.q && f.a)

    const title = locale === 'tr' ? 'Sıkça Sorulan Sorular' : 'Frequently Asked Questions'

    return (
        <>
            <JsonLd data={faqPageSchema(items)} />
            <JsonLd
                data={breadcrumbSchema(locale, [
                    { name: locale === 'tr' ? 'Ana Sayfa' : 'Home', path: '/' },
                    { name: title, path: '/sikca-sorulan-sorular' },
                ])}
            />
            <PageHero kicker="S.S.S." title={title} />
            <section className="container-x py-20 md:py-28">
                <div className="mx-auto max-w-3xl">
                    <FaqAccordion items={items} />
                </div>
            </section>
            <CTA locale={locale} />
        </>
    )
}
