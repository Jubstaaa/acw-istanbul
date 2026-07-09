import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { content } from '@/lib/content'
import { PageHero } from '@/components/layout/page-hero'
import { CTA } from '@/components/sections/cta'
import { Reveal } from '@/components/ui/reveal'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    return {
        title: locale === 'en' ? 'References' : 'Referanslar',
        description:
            locale === 'en'
                ? 'Brands that trust ACW İstanbul.'
                : 'ACW İstanbul’a güvenen markalar.',
        alternates: { canonical: '/referanslar' },
    }
}

export default async function ReferencesPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)
    const refs = content.references.filter(Boolean)

    return (
        <>
            <PageHero
                kicker={locale === 'tr' ? 'Referanslar' : 'References'}
                title={locale === 'tr' ? 'Bize güvenen markalar' : 'Brands that trust us'}
                description={
                    locale === 'tr'
                        ? `${refs.length}+ marka ile global ölçekte projeler ürettik.`
                        : `We have delivered projects at global scale with ${refs.length}+ brands.`
                }
            />

            <section className="container-x py-20 md:py-28">
                <div className="border-ink-900/10 bg-ink-900/10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border sm:grid-cols-3 lg:grid-cols-4">
                    {refs.map((name, i) => (
                        <Reveal key={`${name}-${i}`} delay={(i % 4) * 0.03} y={12}>
                            <div className="bg-paper grid h-24 place-items-center px-4 text-center transition-colors hover:bg-white">
                                <span className="font-display text-ink-800 text-lg font-semibold">
                                    {name}
                                </span>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            <CTA />
        </>
    )
}
