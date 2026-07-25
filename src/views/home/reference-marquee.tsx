import Image from 'next/image'

import { getLocale } from 'next-intl/server'

import { LeadParagraphs } from '@/components/ui/lead-paragraphs'
import { PanelBrand } from '@/components/ui/panel-brand'
import { Reveal } from '@/components/ui/reveal'
import type { Locale } from '@/i18n/routing'
import { getReferences } from '@/lib/cms'
import { findNav, mainNav } from '@/lib/site-config'

import { INTRO, INTRO_LEAD_LINES } from './reference-marquee.constants'

export async function ReferenceMarquee() {
    const locale = (await getLocale()) as Locale
    const references = await getReferences(locale)
    const title = findNav(mainNav, '/referanslar').label[locale]

    return (
        <section
            className="relative bg-black bg-[url('https://acw.fra1.cdn.digitaloceanspaces.com/static/assets/images/bg-neler-yapiyoruz.webp')] bg-cover bg-left bg-no-repeat py-16 text-white md:py-24"
            id="referanslar">
            <PanelBrand />
            <div className="relative z-10 w-auto max-w-[calc(100vw-2rem)] px-4 pt-[120px] md:ml-[clamp(1rem,10.5vw,150px)] md:w-[min(1000px,calc(100vw-7rem))] md:max-w-none md:px-0">
                <Reveal>
                    <h2 className="divider-line text-brand w-full pb-0 text-[24px] leading-[30px] uppercase md:pl-[100px] md:text-[32px]">
                        {title}
                    </h2>
                    <LeadParagraphs
                        className="text-muted mt-4 space-y-4 text-[13px] leading-6 md:max-w-[850px] md:pl-[100px] md:text-base md:leading-6"
                        leadLine={(_lines, i) => INTRO_LEAD_LINES[i] ?? []}
                        paragraphs={INTRO[locale] ?? INTRO.tr}
                    />
                </Reveal>

                <ul className="mt-[35px] grid grid-cols-6 gap-1.5 md:ml-[100px] md:w-[85%] md:grid-cols-3 md:grid-cols-6 md:gap-5">
                    {references.map((logo, i) => (
                        <Reveal
                            key={logo.name}
                            as="li"
                            delay={(i % 12) * 0.02}
                            y={12}>
                            <a
                                className="group block aspect-square rounded-[5px] border border-transparent bg-white p-1 transition-colors duration-300 hover:border-[#da251c] md:rounded-[18px] md:p-2.5"
                                href={logo.href ?? undefined}
                                rel="noopener noreferrer nofollow"
                                target="_blank"
                                title={logo.name}>
                                <div className="relative h-full w-full">
                                    {logo.src && (
                                        <Image
                                            fill
                                            alt={logo.name}
                                            className="object-contain grayscale transition-all duration-300 group-hover:grayscale-0"
                                            sizes="(max-width: 768px) 30vw, 130px"
                                            src={logo.src}
                                        />
                                    )}
                                </div>
                            </a>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>
    )
}
