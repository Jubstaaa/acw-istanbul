import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'
import { CareersRedirect } from './careers-redirect'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    return {
        title: locale === 'en' ? 'Careers' : 'İnsan Kaynakları',
        description:
            locale === 'en'
                ? 'Join the ACW İstanbul team. Explore open roles and send your application.'
                : 'ACW İstanbul ekibine katılın. Açık pozisyonlar için CV’nizle başvurun.',
        alternates: localizedAlternates(locale as Locale, '/insan-kaynaklari'),
    }
}

// İnsan Kaynakları is a site-wide popup now (matching the old site). Any direct
// hit on the old standalone route bounces to the homepage and opens the popup.
export default async function CareersPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)
    return <CareersRedirect locale={locale} />
}
