import type { Locale } from '@/i18n/routing'
import { content, pick, pickList } from '@/lib/content'
import { Reveal } from '@/components/ui/reveal'
import { LeadParagraphs } from '@/components/ui/lead-paragraphs'
import { PanelBrand } from '@/components/ui/panel-brand'

export function Philosophy({ locale }: { locale: Locale }) {
    const title = pick(content.about.title, locale)
    const paragraphs = pickList(content.about.paragraphs, locale)
    const badgeLines = pick(content.about.badge, locale).split('\n').filter(Boolean)

    return (
        <section
            id="bizkimiz"
            className="panel bg-[url('/assets/images/bg-bizkimiz.jpg')] bg-black text-white md:flex md:items-end"
        >
            <div className="pointer-events-none absolute inset-0 bg-ink-950/80" />
            <PanelBrand />
            <Reveal className="relative z-10 w-auto max-w-[calc(100vw-2rem)] px-4 py-12 md:w-[min(1000px,calc(100vw-7rem))] md:max-w-none md:px-0 md:pt-[200px] md:pb-0 md:mb-[clamp(1rem,11vh,100px)] md:ml-[clamp(1rem,10.5vw,150px)]">
                <h2 className="divider-line w-full pb-3 text-[24px] leading-[30px] text-brand uppercase md:pl-[100px] md:text-[32px]">
                    {title}
                </h2>
                <h3 className="mt-3 text-[20px] text-white md:pl-[100px] md:text-[23px]">Acwistanbul...</h3>
                <LeadParagraphs
                    paragraphs={paragraphs}
                    leadLine={(lines) => (lines.length > 1 ? 0 : [])}
                    className="mt-4 space-y-4 text-[13px] leading-6 text-muted md:max-w-[850px] md:pl-[100px] md:text-lg md:leading-[24px]"
                />
                <p className="mt-4 text-[13px] leading-6 md:pl-[100px] md:text-lg md:leading-[24px]">
                    {badgeLines.map((line) => (
                        <span key={line} className="text-brand block font-bold">
                            {line}
                        </span>
                    ))}
                </p>
            </Reveal>
        </section>
    )
}
