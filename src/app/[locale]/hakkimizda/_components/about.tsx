import { getLocale, getTranslations } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'

import { PageHero } from '@/components/page-hero/page-hero'
import { SubpagePanel } from '@/components/subpage-panel/subpage-panel'
import { LeadParagraphs } from '@/components/ui/lead-paragraphs'
import { Link } from '@/i18n/navigation'
import { content, pick, pickList } from '@/lib/content'

export async function AboutView() {
    const locale = (await getLocale()) as Locale
    const t = await getTranslations('about')
    const paragraphs = pickList(content.about.paragraphs, locale)

    return (
        <>
            <PageHero title={t('heroTitle')} />

            <SubpagePanel
                heading={pick(content.about.title, locale)}
                headingClassName="md:text-[50px] md:leading-[45px]">
                <LeadParagraphs
                    className="space-y-5 text-[15px] leading-[1.8] font-light text-white/90 md:text-[20px]"
                    leadClassName="text-brand block font-bold"
                    leadLine={lines => (lines.length > 1 ? 0 : [])}
                    paragraphs={paragraphs}
                />

                <div className="text-ink-900 mt-8 inline-flex flex-wrap items-center justify-center gap-x-2 rounded-[100px] bg-[linear-gradient(90deg,#ffe900,#ffc107)] px-6 py-3 text-center text-sm font-extrabold uppercase md:mt-[50px] md:px-[35px] md:text-base">
                    {pick(content.about.badge, locale)
                        .split('\n')
                        .map((line, i) => (
                            <span key={i}>{line}</span>
                        ))}
                </div>

                <div className="mt-10 flex flex-wrap gap-5 md:mt-[60px]">
                    <Link
                        className="bg-brand text-ink-900 inline-block rounded-[15px] px-[45px] py-[18px] text-base font-bold uppercase transition-transform hover:scale-105"
                        href="/referanslar">
                        {t('seeWork')}
                    </Link>
                    <button
                        className="hover:text-ink-900 inline-block rounded-[15px] border-2 border-white px-[45px] py-[18px] text-base font-bold text-white uppercase transition-colors hover:bg-white"
                        data-modal="insan-kaynaklari"
                        type="button">
                        {t('joinUs')}
                    </button>
                </div>
            </SubpagePanel>
        </>
    )
}
