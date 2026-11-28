import { getTranslations } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'

import { ContactSection } from '@/components/contact-section/contact-section'
import { PageHero } from '@/components/page-hero/page-hero'

export async function ContactView({ locale }: { locale: Locale }) {
    const t = await getTranslations('contact')

    return (
        <div className="overflow-x-hidden">
            <PageHero title={t('title')} />
            <ContactSection
                contentClassName="container mx-auto"
                headingLevel="h1"
                locale={locale}
            />
        </div>
    )
}
