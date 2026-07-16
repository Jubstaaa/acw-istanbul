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
            className="panel bg-[url('/assets/images/bg-bizkimiz.jpg')] bg-black text-white"
        >
            <Reveal className="panel-content !static px-4 py-12 md:!absolute md:right-auto md:w-[1000px] md:px-0 md:py-0 w-auto right-4 max-w-[calc(100vw-2rem)]">
                <h2 className="divider-line w-full pb-3 text-[24px] font-bold text-brand uppercase md:pl-[100px] md:text-[32px]">
                    {title}
                </h2>
                <LeadParagraphs
                    paragraphs={paragraphs}
                    className="mt-4 space-y-4 text-[13px] leading-6 text-muted md:max-w-[850px] md:pl-[100px] md:text-lg md:leading-normal"
                />
            </Reveal>
        </section>
    )
}
