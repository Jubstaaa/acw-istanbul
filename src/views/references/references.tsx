import Image from 'next/image'

import { getLocale, getTranslations } from 'next-intl/server'

import { PageHero } from '@/components/page-hero/page-hero'
import { SubpagePanel } from '@/components/subpage-panel/subpage-panel'
import { LeadParagraphs } from '@/components/ui/lead-paragraphs'
import { Reveal } from '@/components/ui/reveal'
import type { Locale } from '@/i18n/routing'
import { getReferences } from '@/lib/cms'

import { INTRO } from './references.constants'

export async function ReferencesView() {
    const locale = (await getLocale()) as Locale
    const t = await getTranslations('references')
    const references = await getReferences(locale)

    return (
        <>
            <PageHero title={t('heroTitle')} />

            <SubpagePanel
                heading={t('heading')}
                after={
                    <div className="mt-10 grid grid-cols-2 gap-4 md:mt-14 md:grid-cols-4 md:gap-5">
                        {references.map((logo, i) => (
                            <Reveal
                                key={logo.name}
                                delay={(i % 8) * 0.02}
                                y={12}>
                                <a
                                    className="group flex h-28 items-center justify-center rounded-2xl border-2 border-transparent bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#da251c] hover:shadow-xl md:h-[150px]"
                                    href={logo.href ?? undefined}
                                    rel="noopener noreferrer nofollow"
                                    target="_blank"
                                    title={logo.name}>
                                    <div className="relative h-16 w-full md:h-20">
                                        {logo.src && (
                                            <Image
                                                fill
                                                alt={logo.name}
                                                className="object-contain opacity-80 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                                                sizes="(max-width: 768px) 45vw, 220px"
                                                src={logo.src}
                                            />
                                        )}
                                    </div>
                                </a>
                            </Reveal>
                        ))}
                    </div>
                }>
                <LeadParagraphs
                    className="space-y-5 text-[15px] leading-[1.6] font-light text-white/85 md:text-[17px]"
                    leadClassName="text-brand block font-bold"
                    leadLine={(_lines, i) => (i === 2 ? 1 : 0)}
                    paragraphs={INTRO[locale]}
                />
            </SubpagePanel>
        </>
    )
}
