import type { Metadata } from 'next'
import Image from 'next/image'
import { setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { getReferenceLogos } from '@/lib/references'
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
            locale === 'en' ? 'Brands that trust ACW İstanbul.' : 'ACW İstanbul’a güvenen markalar.',
        alternates: { canonical: '/referanslar' },
    }
}

export default async function ReferencesPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)
    const logos = getReferenceLogos()

    return (
        <>
            <PageHero
                kicker={locale === 'tr' ? 'Referanslar' : 'References'}
                title={locale === 'tr' ? 'Bize güvenen markalar' : 'Brands that trust us'}
                description={
                    locale === 'tr'
                        ? `${logos.length}+ marka ile global ölçekte projeler ürettik.`
                        : `We have delivered projects at global scale with ${logos.length}+ brands.`
                }
            />

            <section className="container-x py-20 md:py-28">
                <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-900/10 bg-ink-900/10 sm:grid-cols-3 lg:grid-cols-5">
                    {logos.map((logo, i) => (
                        <Reveal key={logo.src} delay={(i % 5) * 0.02} y={10}>
                            <div className="group grid h-28 place-items-center bg-white px-6 transition-colors hover:bg-paper">
                                <div className="relative h-14 w-full">
                                    <Image
                                        src={logo.src}
                                        alt={logo.name}
                                        fill
                                        sizes="180px"
                                        className="object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                                    />
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            <CTA />
        </>
    )
}
