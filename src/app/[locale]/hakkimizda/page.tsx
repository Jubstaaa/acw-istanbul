import type { Metadata } from 'next'

import { setRequestLocale } from 'next-intl/server'

import { PageHero } from '@/components/layout/page-hero'
import { SubpagePanel } from '@/components/layout/subpage-panel'
import { LeadParagraphs } from '@/components/ui/lead-paragraphs'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { content, pick, pickList } from '@/lib/content'
import { localizedAlternates } from '@/lib/seo'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const l = locale as Locale
    return {
        alternates: localizedAlternates(locale as Locale, '/hakkimizda'),
        description: pickList(content.about.paragraphs, l)[0]?.slice(0, 155),
        title: l === 'en' ? 'About' : 'Biz Kimiz',
    }
}

export default async function AboutPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)
    const paragraphs = pickList(content.about.paragraphs, locale)

    return (
        <>
            <PageHero title={locale === 'en' ? 'About Us' : 'Hakkımızda'} />

            <SubpagePanel
                heading={pick(content.about.title, locale)}
                headingClassName="md:text-[50px] md:leading-[45px]">
                {/* Legacy .acw-description — 20px/1.8/300 rgba(255,255,255,.9);
                    only the lead lines of multi-line paragraphs go yellow. */}
                <LeadParagraphs
                    className="space-y-5 text-[15px] leading-[1.8] font-light text-white/90 md:text-[20px]"
                    leadClassName="text-brand block font-bold"
                    leadLine={lines => (lines.length > 1 ? 0 : [])}
                    paragraphs={paragraphs}
                />

                {/* Legacy badge — single-line pill, #ffe900→#ffc107 gradient. */}
                <div className="text-ink-900 mt-8 inline-flex flex-wrap items-center justify-center gap-x-2 rounded-[100px] bg-[linear-gradient(90deg,#ffe900,#ffc107)] px-6 py-3 text-center text-sm font-extrabold uppercase md:mt-[50px] md:px-[35px] md:text-base">
                    {pick(content.about.badge, locale)
                        .split('\n')
                        .map((line, i) => (
                            <span key={i}>{line}</span>
                        ))}
                </div>

                {/* Legacy .acw-main-btn group — 15px radius, 18/45 padding. */}
                <div className="mt-10 flex flex-wrap gap-5 md:mt-[60px]">
                    <Link
                        className="bg-brand text-ink-900 inline-block rounded-[15px] px-[45px] py-[18px] text-base font-bold uppercase transition-transform hover:scale-105"
                        href="/referanslar">
                        {locale === 'en' ? 'See Our Work' : 'İşlerimizi Görün'}
                    </Link>
                    <button
                        className="hover:text-ink-900 inline-block rounded-[15px] border-2 border-white px-[45px] py-[18px] text-base font-bold text-white uppercase transition-colors hover:bg-white"
                        data-modal="insan-kaynaklari"
                        type="button">
                        {locale === 'en' ? 'Join Us' : 'Bize Katılın'}
                    </button>
                </div>
            </SubpagePanel>
        </>
    )
}
