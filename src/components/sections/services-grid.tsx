import type { Locale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { whatWeDoIntroParagraphs, whatWeDoLeadLines } from '@/lib/content'
import { findNav, mainNav, services } from '@/lib/site-config'
import { Reveal } from '@/components/ui/reveal'
import { LeadParagraphs } from '@/components/ui/lead-paragraphs'
import { PanelBrand } from '@/components/ui/panel-brand'

// Legacy #neler-yapiyoruz .work-list-text — 8 services, in the original
// order (no BT Hizmetleri on the homepage list), desktop only.
const WORK_LIST_SLUGS = [
    'grafik-tasarim',
    'sosyal-medya-yonetimi',
    'web-tasarim-ve-e-ticaret-yazilim',
    'tanitim-ve-reklam-filmi',
    'icerik-yonetimi-ve-seo-calismalari',
    'yapay-zeka',
    'reklam-fotografciligi',
    'pr-ve-organizasyon',
]

export function ServicesGrid({ locale }: { locale: Locale }) {
    const title = findNav(mainNav, '/neler-yapiyoruz').label[locale]
    const [subtitle, ...paragraphs] = whatWeDoIntroParagraphs(locale)
    const workList = WORK_LIST_SLUGS.map((slug) => services.find((s) => s.slug === slug)!)

    return (
        <section
            id="neler-yapiyoruz"
            className="panel bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] bg-black text-white md:flex md:items-end"
        >
            <div className="pointer-events-none absolute inset-0 bg-ink-950/80" />
            <PanelBrand />
            <Reveal className="relative z-10 w-auto max-w-[calc(100vw-2rem)] px-4 py-12 md:w-[min(1000px,calc(100vw-7rem))] md:max-w-none md:px-0 md:pt-[200px] md:pb-0 md:mb-[clamp(1rem,11vh,100px)] md:ml-[clamp(1rem,10.5vw,150px)]">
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
                <ul className="mt-[35px] hidden w-[min(1300px,calc(100vw-260px))] grid-cols-8 md:grid md:pl-0 lg:ml-[100px]">
                    {workList.map((service) => (
                        <li key={service.slug} className="border-brand border-l-2">
                            <Link
                                href={`/${service.slug}`}
                                className="block pl-[5px] text-base leading-[26px] text-[#ccc] transition-colors hover:text-white"
                            >
                                {service.title[locale]}
                            </Link>
                        </li>
                    ))}
                </ul>
            </Reveal>
        </section>
    )
}
