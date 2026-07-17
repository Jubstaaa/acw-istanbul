import type { Locale } from '@/i18n/routing'
import { whatWeDoIntroParagraphs, whatWeDoLeadLines } from '@/lib/content'
import { findNav, mainNav } from '@/lib/site-config'
import { Reveal } from '@/components/ui/reveal'
import { LeadParagraphs } from '@/components/ui/lead-paragraphs'

export function ServicesGrid({ locale }: { locale: Locale }) {
    const title = findNav(mainNav, '/neler-yapiyoruz').label[locale]
    const [subtitle, ...paragraphs] = whatWeDoIntroParagraphs(locale)

    return (
        <section
            id="neler-yapiyoruz"
            className="panel bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] bg-black text-white md:flex md:items-end"
        >
            <div className="pointer-events-none absolute inset-0 bg-ink-950/80" />
            <Reveal className="relative z-10 w-auto max-w-[calc(100vw-2rem)] px-4 py-12 md:w-[min(1000px,calc(100vw-7rem))] md:max-w-none md:px-0 md:py-0 md:mb-[clamp(1rem,8vh,100px)] md:ml-[clamp(1rem,8vw,150px)]">
                <h2 className="divider-line w-full pb-3 text-[24px] leading-[30px] text-brand uppercase md:pl-[100px] md:text-[32px]">
                    {title}
                </h2>
                <div className="mt-4 md:max-w-[850px] md:pl-[100px]">
                    <p className="text-base text-white">{subtitle}</p>
                    <LeadParagraphs
                        paragraphs={paragraphs}
                        leadLine={(_lines, i) => whatWeDoLeadLines[i] ?? []}
                        className="mt-3 space-y-3 text-[13px] leading-6 text-muted md:text-base"
                    />
                </div>
            </Reveal>
        </section>
    )
}
