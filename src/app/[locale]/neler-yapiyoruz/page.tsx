import type { Metadata } from 'next'
import Image from 'next/image'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'
import { services } from '@/lib/site-config'
import { content, pick, whatWeDoIntroParagraphs, whatWeDoLeadLines } from '@/lib/content'
import { PageHero } from '@/components/layout/page-hero'
import { ServiceIcon } from '@/components/ui/service-icon'
import { CTA } from '@/components/sections/cta'
import { Reveal } from '@/components/ui/reveal'
import { LeadParagraphs } from '@/components/ui/lead-paragraphs'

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

    const [subtitle, ...paragraphs] = whatWeDoIntroParagraphs(locale)
    const title = locale === 'en' ? 'What We Do' : 'Hizmetlerimiz'
    const heading = locale === 'en' ? 'What We Do' : 'Neler Yapıyoruz'
    const areasHeading = locale === 'en' ? 'Our Expertise' : 'Hizmet Alanlarımız'
    const strengthenHeading =
        locale === 'en' ? 'Strengthen Your Brand with ACW Istanbul' : 'ACW İstanbul ile Markanızı Güçlendirin'

    return (
        <>
            <PageHero title={title} />

            <section className="panel bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] bg-black py-16 text-white md:py-24">
                <div className="bg-ink-950/80 pointer-events-none absolute inset-0" />
                <div className="container-x relative">
                    <Reveal className="mb-10 flex justify-center md:mb-14">
                        <Link href="/" className="flex items-center gap-3">
                            <Image
                                src="/assets/images/logo-transparent.png"
                                alt="ACW İstanbul"
                                width={160}
                                height={48}
                                className="h-9 w-auto md:h-12"
                            />
                            <Image
                                src="/assets/images/logo-seperaator.png"
                                alt=""
                                width={40}
                                height={48}
                                className="h-9 w-auto md:h-12"
                            />
                        </Link>
                    </Reveal>

                    <Reveal
                        delay={0.08}
                        className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl backdrop-blur-xl md:rounded-[30px] md:p-12"
                    >
                        <div className="mb-6 flex items-center gap-4">
                            <span className="bg-brand h-10 w-1.5 shrink-0 rounded-full md:h-14" />
                            <h2 className="text-brand font-display text-2xl font-black uppercase md:text-[40px] md:leading-[48px]">
                                {heading}
                            </h2>
                        </div>

                        {subtitle && (
                            <p className="mb-5 text-xl font-semibold text-white md:text-2xl">{subtitle}</p>
                        )}

                        <LeadParagraphs
                            paragraphs={paragraphs.slice(0, 3)}
                            leadLine={(_lines, i) => whatWeDoLeadLines[i] ?? []}
                            leadClassName="text-brand block font-bold"
                            className="space-y-4 text-[15px] leading-[1.6] font-light text-white/85 md:text-[17px]"
                        />

                        <h3 className="text-brand mt-8 mb-4 text-xl font-extrabold md:text-2xl">
                            {strengthenHeading}
                        </h3>

                        <div className="border-brand/40 bg-brand/[0.07] mt-2 rounded-2xl border-l-4 p-5 md:p-6">
                            <LeadParagraphs
                                paragraphs={paragraphs.slice(3, 4)}
                                leadLine={(_lines, i) => whatWeDoLeadLines[i + 3] ?? []}
                                leadClassName="text-brand block font-bold"
                                className="space-y-4 text-[15px] leading-[1.6] font-light text-white/85 md:text-[17px]"
                            />
                        </div>

                        <div className="mt-6 text-white/70">
                            <LeadParagraphs
                                paragraphs={paragraphs.slice(4, 7)}
                                leadLine={(_lines, i) => whatWeDoLeadLines[i + 4] ?? []}
                                leadClassName="text-brand block font-bold"
                                className="space-y-4 text-[15px] leading-[1.6] font-light md:text-[17px]"
                            />
                        </div>

                        <div className="mt-8">
                            <LeadParagraphs
                                paragraphs={paragraphs.slice(7, 8)}
                                leadLine={(_lines, i) => whatWeDoLeadLines[i + 7] ?? []}
                                leadClassName="text-brand block font-bold"
                                className="space-y-4 text-lg leading-[1.6] font-light text-white/85 md:text-xl"
                            />
                        </div>
                    </Reveal>

                    <Reveal delay={0.12} className="mt-14 md:mt-20">
                        <h3 className="text-brand mb-8 text-center text-sm font-bold tracking-[0.25em] uppercase md:mb-10 md:text-base">
                            {areasHeading}
                        </h3>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-5">
                            {services.map((s, i) => (
                                <Reveal key={s.slug} delay={0.03 * i}>
                                    <Link
                                        href={`/${s.slug}`}
                                        className="hover:bg-brand group flex min-h-[100px] flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-transparent hover:text-ink-900 hover:shadow-[0_20px_40px_rgba(254,236,0,0.2)]"
                                    >
                                        <ServiceIcon
                                            name={s.icon}
                                            className="text-brand size-6 transition-colors group-hover:text-ink-900"
                                        />
                                        <span className="text-sm leading-tight font-semibold">
                                            {s.title[locale]}
                                        </span>
                                    </Link>
                                </Reveal>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            <CTA locale={locale} />
        </>
    )
}
