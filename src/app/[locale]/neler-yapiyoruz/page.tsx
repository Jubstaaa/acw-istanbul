import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { ArrowUpRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'
import { services } from '@/lib/site-config'
import { content, pick } from '@/lib/content'
import { PageHero } from '@/components/layout/page-hero'
import { ServiceIcon } from '@/components/ui/service-icon'
import { CTA } from '@/components/sections/cta'
import { Reveal } from '@/components/ui/reveal'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const l = locale as Locale
    return {
        title: l === 'en' ? 'What We Do' : 'Neler Yapıyoruz',
        description: pick(content.home.whatWeDoIntro, l).replace(/\s+/g, ' ').slice(0, 155),
        alternates: localizedAlternates(locale as Locale, '/neler-yapiyoruz'),
    }
}

export default async function WhatWeDoPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)

    return (
        <>
            <PageHero title={locale === 'en' ? 'What We Do' : 'Neler Yapıyoruz'} />

            <section className="container-x py-20 md:py-28">
                <div className="prose-acw mb-16 whitespace-pre-line">
                    {pick(content.home.whatWeDoIntro, locale)}
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {services.map((s, i) => (
                        <Reveal key={s.slug} delay={(i % 2) * 0.06} y={16}>
                            <Link
                                href={`/${s.slug}`}
                                className="group flex h-full items-center gap-5 rounded-2xl border border-ink-900/10 bg-white p-7 transition-all hover:border-ink-900/25 hover:shadow-xl hover:shadow-ink-900/5"
                            >
                                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-ink-900 text-brand transition-colors group-hover:bg-brand group-hover:text-ink-900">
                                    <ServiceIcon name={s.icon} className="size-7" />
                                </span>
                                <h2 className="flex-1 text-xl font-bold text-ink-900">{s.title[locale]}</h2>
                                <ArrowUpRight className="size-6 text-ink-300 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-900" />
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </section>

            <CTA locale={locale} />
        </>
    )
}
