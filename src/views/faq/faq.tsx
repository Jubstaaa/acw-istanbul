import { getLocale, getTranslations } from 'next-intl/server'

import { PageHero } from '@/components/layout/page-hero'
import { FaqAccordion } from '@/components/sections/faq-accordion'
import { JsonLd } from '@/components/seo/json-ld'
import type { Locale } from '@/i18n/routing'
import { content, pick } from '@/lib/content'
import { breadcrumbSchema, faqPageSchema } from '@/lib/schema'

export async function FaqView() {
    const locale = (await getLocale()) as Locale
    const t = await getTranslations('faq')

    const items = content.faq
        .map(f => ({ a: pick(f.a, locale), q: pick(f.q, locale) }))
        .filter(f => f.q && f.a)

    return (
        <>
            <JsonLd data={faqPageSchema(items)} />
            <JsonLd
                data={breadcrumbSchema(locale, [
                    { name: t('home'), path: '/' },
                    { name: t('heroTitle'), path: '/sikca-sorulan-sorular' },
                ])}
            />
            <PageHero title={t('heroTitle')} />
            <FaqAccordion items={items} variant="standalone" />
        </>
    )
}
