import type { Locale } from '@/i18n/routing'
import { content, pick, pickList } from '@/lib/content'
import { Reveal } from '@/components/ui/reveal'
import { LeadParagraphs } from '@/components/ui/lead-paragraphs'

export function Philosophy({ locale }: { locale: Locale }) {
    const title = pick(content.about.title, locale)
    const paragraphs = pickList(content.about.paragraphs, locale)

    return (
        <section
            id="bizkimiz"
            className="panel bg-[url('/assets/images/bg-bizkimiz.jpg')] bg-black text-white md:flex md:items-end"
        >
            <div className="pointer-events-none absolute inset-0 bg-ink-950/80" />
            <Reveal className="relative z-10 w-auto max-w-[calc(100vw-2rem)] px-4 py-12 md:w-[min(1000px,calc(100vw-7rem))] md:max-w-none md:px-0 md:py-0 md:mb-[clamp(1rem,8vh,100px)] md:ml-[clamp(1rem,8vw,150px)]">
                <h2 className="divider-line w-full pb-3 text-[24px] leading-[30px] text-brand uppercase md:pl-[100px] md:text-[32px]">
                    {title}
                </h2>
                <LeadParagraphs
                    paragraphs={paragraphs}
                    className="mt-4 space-y-4 text-[13px] leading-6 text-muted md:max-w-[850px] md:pl-[100px] md:text-lg md:leading-[24px]"
                />
            </Reveal>
        </section>
    )
}
