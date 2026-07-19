import type { Metadata } from 'next'

import { setRequestLocale } from 'next-intl/server'

import { PageHero } from '@/components/layout/page-hero'
import { FaqAccordion } from '@/components/sections/faq-accordion'
import { JsonLd } from '@/components/seo/json-ld'
import type { Locale } from '@/i18n/routing'
import { content, pick } from '@/lib/content'
import { breadcrumbSchema, faqPageSchema } from '@/lib/schema'
import { localizedAlternates } from '@/lib/seo'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    return {
        alternates: localizedAlternates(
            locale as Locale,
            '/sikca-sorulan-sorular'
        ),
        description:
            locale === 'en'
                ? 'Frequently asked questions about ACW İstanbul.'
                : 'ACW İstanbul hakkında sıkça sorulan sorular.',
        title: locale === 'en' ? 'FAQ' : 'Sıkça Sorulan Sorular',
    }
}

export default async function FaqPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)

    const items = content.faq
        .map(f => ({ a: pick(f.a, locale), q: pick(f.q, locale) }))
        .filter(f => f.q && f.a)

    const title =
        locale === 'tr' ? 'Sıkça Sorulan Sorular' : 'Frequently Asked Questions'

    return (
        <>
            <JsonLd data={faqPageSchema(items)} />
            <JsonLd
                data={breadcrumbSchema(locale, [
                    { name: locale === 'tr' ? 'Ana Sayfa' : 'Home', path: '/' },
                    { name: title, path: '/sikca-sorulan-sorular' },
                ])}
            />
            <PageHero title={title} />
            <FaqAccordion items={items} locale={locale} variant="standalone" />
        </>
    )
}
