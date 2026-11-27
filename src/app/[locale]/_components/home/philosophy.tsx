import { getLocale } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'

import { LeadParagraphs } from '@/components/ui/lead-paragraphs'
import { PanelBrand } from '@/components/ui/panel-brand'
import { Reveal } from '@/components/ui/reveal'
import { content, pick, pickList } from '@/lib/content'

export async function Philosophy() {
    const locale = (await getLocale()) as Locale
    const title = pick(content.about.title, locale)
    const paragraphs = pickList(content.about.paragraphs, locale)
    const badgeLines = pick(content.about.badge, locale)
        .split('\n')
        .filter(Boolean)

    return (
        <section
            className="panel bg-black bg-[url('https://acw.fra1.cdn.digitaloceanspaces.com/static/assets/images/bg-bizkimiz.webp')] text-white md:flex md:items-end"
            id="bizkimiz">
            <PanelBrand />
            <Reveal className="relative z-10 w-auto max-w-[calc(100vw-2rem)] px-4 py-12 pt-[200px] md:mb-[clamp(1rem,11vh,100px)] md:ml-[clamp(1rem,10.5vw,150px)] md:w-[min(1000px,calc(100vw-7rem))] md:max-w-none md:px-0 md:pb-0">
                <h2 className="divider-line text-brand w-full pb-0 text-[24px] leading-[30px] uppercase md:pl-[100px] md:text-[32px]">
                    {title}
                </h2>
                <h3 className="mt-3 text-[20px] text-white md:pl-[100px] md:text-[23px]">
                    Acwistanbul...
                </h3>
                <LeadParagraphs
                    className="text-muted mt-4 space-y-4 text-[13px] leading-6 md:max-w-[850px] md:pl-[100px] md:text-lg md:leading-[24px]"
                    leadLine={lines => (lines.length > 1 ? 0 : [])}
                    paragraphs={paragraphs}
                />
                <p className="mt-4 text-[13px] leading-6 md:pl-[100px] md:text-lg md:leading-[24px]">
                    {badgeLines.map(line => (
                        <span className="text-brand block font-bold" key={line}>
                            {line}
                        </span>
                    ))}
                </p>
            </Reveal>
        </section>
    )
}
