import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'
import { PageHero } from '@/components/layout/page-hero'
import { CareerForm } from '@/components/contact/career-form'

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
                ? 'Join the ACW İstanbul team. Explore open roles in design, development, social media and content, and send your application.'
                : 'ACW İstanbul ekibine katılın. Tasarım, yazılım, sosyal medya ve içerik pozisyonlarına CV’nizle başvurun.',
        alternates: localizedAlternates(locale as Locale, '/insan-kaynaklari'),
    }
}

const intro = {
    tr: 'ACW İstanbul ailesine katılmak için formu eksiksiz doldurarak ve CV’nizi de ekleyerek başvuru yapabilirsiniz.',
    en: 'To join the ACW İstanbul family, fill in the form completely and attach your CV to apply.',
}

export default async function CareersPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)

    return (
        <>
            <PageHero
                title={locale === 'en' ? 'Careers' : 'İnsan Kaynakları'}
                description={intro[locale]}
            />
            <section className="panel relative bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] bg-black py-16 md:py-24">
                <div className="bg-ink-950/80 pointer-events-none absolute inset-0" />
                <div className="container-x relative mx-auto max-w-2xl">
                    <CareerForm locale={locale} />
                </div>
            </section>
        </>
    )
}
