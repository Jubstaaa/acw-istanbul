import type { Metadata } from 'next'
import Image from 'next/image'
import { setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'
import references from '@/content/references.json'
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
                ? 'Brands that trust ACW İstanbul — a selection of clients across retail, hospitality, industry and more.'
                : 'ACW İstanbul’a güvenen markalar — perakende, otelcilik, sanayi ve daha fazlasından seçme referanslar.',
        alternates: localizedAlternates(locale as Locale, '/referanslar'),
    }
}

export default async function ReferencesPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)
    const logos = references

    return (
        <>
            <PageHero title={locale === 'en' ? 'References' : 'Referanslar'} />

            <section className="container-x py-20 md:py-28">
                <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-900/10 bg-ink-900/10 sm:grid-cols-3 lg:grid-cols-4">
                    {logos.map((logo, i) => {
                        const cardClass =
                            'group grid h-40 place-items-center bg-white px-8 transition-colors hover:bg-paper'
                        const inner = (
                            <div className="relative h-24 w-full">
                                <Image
                                    src={logo.src}
                                    alt={logo.name}
                                    fill
                                    sizes="180px"
                                    className="object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                                />
                            </div>
                        )
                        return (
                            <Reveal key={logo.src} delay={(i % 4) * 0.02} y={10}>
                                {logo.href ? (
                                    <a
                                        href={logo.href}
                                        target="_blank"
                                        rel="noopener noreferrer nofollow"
                                        title={logo.name}
                                        className={cardClass}
                                    >
                                        {inner}
                                    </a>
                                ) : (
                                    <div className={cardClass}>{inner}</div>
                                )}
                            </Reveal>
                        )
                    })}
                </div>
            </section>

            <CTA locale={locale} />
        </>
    )
}
