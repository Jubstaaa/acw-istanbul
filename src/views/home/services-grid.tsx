import { getLocale } from 'next-intl/server'

import { LeadParagraphs } from '@/components/ui/lead-paragraphs'
import { PanelBrand } from '@/components/ui/panel-brand'
import { Reveal } from '@/components/ui/reveal'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { whatWeDoIntroParagraphs, whatWeDoLeadLines } from '@/lib/content'
import { findNav, mainNav } from '@/lib/site-config'

import { WORK_LIST } from './services-grid.constants'

export async function ServicesGrid() {
    const locale = (await getLocale()) as Locale
    const title = findNav(mainNav, '/neler-yapiyoruz').label[locale]
    const [subtitle, ...paragraphs] = whatWeDoIntroParagraphs(locale)

    return (
        <section
            className="panel bg-black bg-[url('https://acw.fra1.cdn.digitaloceanspaces.com/static/assets/images/bg-neler-yapiyoruz.webp')] text-white md:flex md:items-end"
            id="neler-yapiyoruz">
            <PanelBrand />
            <Reveal className="relative z-10 w-auto max-w-[calc(100vw-2rem)] px-4 py-12 pt-[200px] md:mb-[clamp(1rem,11vh,100px)] md:ml-[clamp(1rem,10.5vw,150px)] md:w-[min(1000px,calc(100vw-7rem))] md:max-w-none md:px-0 md:pb-0">
                <h2 className="divider-line text-brand w-full pb-0 text-[24px] leading-[30px] uppercase md:pl-[100px] md:text-[32px]">
                    {title}
                </h2>
                <div className="mt-4 md:max-w-[850px] md:pl-[100px]">
                    <p className="text-base text-[23px] text-white">
                        {subtitle}
                    </p>
                    <LeadParagraphs
                        className="text-muted mt-3 space-y-3 text-[13px] leading-6 md:text-base"
                        leadLine={(_lines, i) => whatWeDoLeadLines[i] ?? []}
                        paragraphs={paragraphs}
                    />
                </div>
                <ul className="mt-[35px] hidden w-[min(1300px,calc(100vw-260px))] grid-cols-8 md:grid md:pl-0 lg:ml-[100px]">
                    {WORK_LIST.map(({ label, slug }) => (
                        <li key={slug} className="border-brand border-l-2">
                            <Link
                                className="block pl-[5px] text-base leading-[26px] text-[#ccc] transition-colors hover:text-white"
                                href={`/${slug}`}>
                                {label[locale][0]}
                                <br />
                                {label[locale][1]}
                            </Link>
                        </li>
                    ))}
                </ul>
            </Reveal>
        </section>
    )
}
