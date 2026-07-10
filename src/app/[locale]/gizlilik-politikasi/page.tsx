import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'
import { content, pick } from '@/lib/content'
import { PageHero } from '@/components/layout/page-hero'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    return {
        title: pick(content.privacy.title, locale as Locale) || 'Gizlilik Politikası',
        alternates: localizedAlternates(locale as Locale, '/gizlilik-politikasi'),
        robots: { index: false, follow: true },
    }
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)

    return (
        <>
            <PageHero
                kicker={locale === 'tr' ? 'Yasal' : 'Legal'}
                title={
                    pick(content.privacy.title, locale) ||
                    (locale === 'tr' ? 'Gizlilik Politikası' : 'Privacy Policy')
                }
            />
            <section className="container-x py-20 md:py-28">
                <div className="prose-acw mx-auto whitespace-pre-line">
                    {pick(content.privacy.html, locale)}
                </div>
            </section>
        </>
    )
}
