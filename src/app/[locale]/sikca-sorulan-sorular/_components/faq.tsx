import { getLocale, getTranslations } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'

import { FaqAccordion } from '@/components/faq-accordion/faq-accordion'
import { JsonLd } from '@/components/json-ld/json-ld'
import { PageHero } from '@/components/page-hero/page-hero'
import { getFaq } from '@/lib/cms'
import { breadcrumbSchema, faqPageSchema } from '@/lib/schema'

export async function FaqView() {
    const locale = (await getLocale()) as Locale
    const t = await getTranslations('faq')

    const items = await getFaq(locale)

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
