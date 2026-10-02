import { getTranslations } from 'next-intl/server'

import { CareerForm } from '@/components/career-form/career-form'
import { PageHero } from '@/components/page-hero/page-hero'

export async function CareersView() {
    const t = await getTranslations('careers')

    return (
        <>
            <PageHero title={t('title')} />
            <section className="bg-paper py-16 md:py-24">
                <div className="container mx-auto max-w-4xl px-4">
                    <p className="text-ink-800 mb-8 text-center md:text-lg">
                        {t('intro')}
                    </p>
                    <CareerForm />
                </div>
            </section>
        </>
    )
}
