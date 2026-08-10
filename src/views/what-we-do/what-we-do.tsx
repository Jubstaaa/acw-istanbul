import { getLocale, getTranslations } from 'next-intl/server'

import { PageHero } from '@/components/page-hero/page-hero'
import { SubpagePanel } from '@/components/subpage-panel/subpage-panel'
import { MarkedText } from '@/components/ui/marked-text'
import { Reveal } from '@/components/ui/reveal'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'

import { AREA_CARDS, COPY } from './what-we-do.constants'

export async function WhatWeDoView() {
    const locale = (await getLocale()) as Locale
    const t = await getTranslations('whatWeDo')
    const copy = COPY[locale] ?? COPY.tr
    const bodyClass =
        'text-[15px] leading-[1.8] font-light text-white/90 md:text-[19px]'

    return (
        <>
            <PageHero title={t('heroTitle')} />

            <SubpagePanel
                heading={t('heading')}
                after={
                    <Reveal className="mt-14 md:mt-[50px]" delay={0.12}>
                        <h3 className="text-brand mb-[30px] text-center text-lg font-black tracking-[3px] uppercase md:text-[28.6px] md:leading-[1.3]">
                            {copy.areasHeading}
                        </h3>
                        <div className="grid grid-cols-2 gap-2.5 md:[grid-template-columns:repeat(auto-fill,minmax(240px,1fr))] md:gap-5">
                            {AREA_CARDS.map((card, i) => (
                                <Reveal key={card.slug} delay={0.03 * i}>
                                    <Link
                                        className="hover:bg-brand hover:text-ink-900 flex min-h-[80px] items-center justify-center rounded-[20px] border border-white/10 bg-white/5 p-4 text-center text-[13px] leading-snug font-semibold whitespace-pre-line backdrop-blur-[10px] transition-all duration-300 hover:-translate-y-2.5 hover:border-transparent hover:shadow-[0_20px_40px_rgba(255,233,0,0.2)] md:min-h-[100px] md:p-[25px] md:text-base"
                                        href={`/${card.slug}`}>
                                        {card.label[locale]}
                                    </Link>
                                </Reveal>
                            ))}
                        </div>
                    </Reveal>
                }>
                <p className={`mb-5 ${bodyClass}`}>{copy.lead}</p>
                <div className={`space-y-4 ${bodyClass}`}>
                    <p>{copy.p1}</p>
                    <p>{copy.p2}</p>
                </div>

                <h3 className="text-brand mt-8 mb-4 text-xl font-extrabold md:text-2xl">
                    {copy.strengthen}
                </h3>

                <div className={`space-y-4 ${bodyClass}`}>
                    <p>
                        <MarkedText text={copy.p3} />
                    </p>
                    <p>{copy.p4}</p>
                </div>

                <div className="testb border-brand/40 bg-brand/[0.07] mt-6 rounded-2xl border-l-4 p-5 md:p-6">
                    <p className={bodyClass}>
                        <span className="block">
                            <MarkedText text={copy.calloutLead} />
                        </span>
                        {copy.callout}
                    </p>
                </div>

                <div className={`mt-6 space-y-1 ${bodyClass}`}>
                    {copy.quotes.map(q => (
                        <p key={q}>{q}</p>
                    ))}
                    <p className="pt-3">{copy.quotesTail}</p>
                </div>

                <div className="mt-8 space-y-1 text-[17px] leading-[1.8] font-light text-white/90 md:text-[22px]">
                    {copy.finale.map(line => (
                        <p key={line}>
                            <MarkedText text={line} />
                        </p>
                    ))}
                </div>
            </SubpagePanel>
        </>
    )
}
