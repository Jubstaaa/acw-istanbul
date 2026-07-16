import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { content, pick } from '@/lib/content'
import { findNav, mainNav, services } from '@/lib/site-config'
import { Reveal } from '@/components/ui/reveal'

export function ServicesGrid({ locale }: { locale: Locale }) {
    const title = findNav(mainNav, '/neler-yapiyoruz').label[locale]
    const [subtitle, ...paragraphs] = pick(content.home.whatWeDoIntro, locale).split('\n\n')

    return (
        <section
            id="neler-yapiyoruz"
            className="panel bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] bg-black text-white"
        >
            <Reveal className="panel-content !static px-4 py-12 md:!absolute md:right-auto md:w-[1000px] md:px-0 md:py-0 w-auto right-4 max-w-[calc(100vw-2rem)]">
                <h2 className="divider-line w-full pb-3 text-[24px] font-bold text-brand uppercase md:pl-[100px] md:text-[32px]">
                    {title}
                </h2>
                <div className="mt-4 md:max-w-[850px] md:pl-[100px]">
                    <p className="text-base font-semibold text-white md:text-[23px]">{subtitle}</p>
                    <div className="mt-3 space-y-3 text-[13px] leading-6 text-muted md:text-base">
                        {paragraphs.map((paragraph, i) => (
                            <p key={i}>{paragraph}</p>
                        ))}
                    </div>
                </div>
                <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-5 md:mt-9 md:ml-[100px]">
                    {services.map((s) => (
                        <li key={s.slug} className="w-[42%] border-l-[3px] border-brand pl-3 sm:w-32 md:w-36">
                            <Link
                                href={`/${s.slug}`}
                                className="block text-[12px] leading-tight text-white/70 uppercase transition-colors hover:text-white"
                            >
                                {s.title[locale]}
                            </Link>
                        </li>
                    ))}
                </ul>
            </Reveal>
        </section>
    )
}
