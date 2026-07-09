import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { ArrowUpRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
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
        title: l === 'tr' ? 'Neler Yapıyoruz' : 'What We Do',
        description: pick(content.home.whatWeDoIntro, l),
        alternates: { canonical: '/neler-yapiyoruz' },
    }
}

export default async function WhatWeDoPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)

    return (
        <>
            <PageHero
                kicker={locale === 'tr' ? 'Neler Yapıyoruz' : 'What We Do'}
                title={
                    locale === 'tr'
                        ? 'Markanız için uçtan uca çözümler'
                        : 'End-to-end solutions for your brand'
                }
                description={pick(content.home.whatWeDoIntro, locale)}
            />

            <section className="container-x py-20 md:py-28">
                <div className="grid gap-6 md:grid-cols-2">
                    {services.map((s, i) => (
                        <Reveal key={s.slug} delay={(i % 2) * 0.06} y={16}>
                            <Link
                                href={`/${s.slug}`}
                                className="group border-ink-900/10 hover:border-ink-900/25 hover:shadow-ink-900/5 flex h-full flex-col rounded-2xl border bg-white p-8 transition-all hover:shadow-xl"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="bg-ink-900 text-brand group-hover:bg-brand group-hover:text-ink-900 grid size-14 place-items-center rounded-2xl transition-colors">
                                        <ServiceIcon name={s.icon} className="size-7" />
                                    </span>
                                    <ArrowUpRight className="text-ink-300 group-hover:text-ink-900 size-6 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </div>
                                <h2 className="text-ink-900 mt-6 text-2xl font-bold">
                                    {s.title[locale]}
                                </h2>
                                <p className="text-ink-600 mt-3 leading-relaxed">
                                    {s.tagline[locale]}
                                </p>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </section>

            <CTA />
        </>
    )
}
