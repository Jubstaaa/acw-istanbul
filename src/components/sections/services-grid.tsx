import type { Locale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { whatWeDoIntroParagraphs, whatWeDoLeadLines } from '@/lib/content'
import { findNav, mainNav } from '@/lib/site-config'
import { Reveal } from '@/components/ui/reveal'
import { LeadParagraphs } from '@/components/ui/lead-paragraphs'
import { PanelBrand } from '@/components/ui/panel-brand'

// Legacy #neler-yapiyoruz .work-list-text — 8 services in the original order
// (no BT Hizmetleri here), desktop only. Each label is forced onto exactly TWO
// lines like the old markup (<br>), which keeps every column the same height.
const WORK_LIST: { slug: string; label: Record<Locale, [string, string]> }[] = [
    { slug: 'grafik-tasarim', label: { tr: ['Grafik', 'Tasarım'], en: ['Brand Identity', 'and Design'] } },
    { slug: 'sosyal-medya-yonetimi', label: { tr: ['Sosyal Medya', 'Yönetimi'], en: ['Social Media', 'Management'] } },
    { slug: 'web-tasarim-ve-e-ticaret-yazilim', label: { tr: ['Web Sitesi', 'Yazılım'], en: ['Web Design and', 'E-Commerce'] } },
    { slug: 'tanitim-ve-reklam-filmi', label: { tr: ['Tanıtım ve', 'Reklam Filmi'], en: ['Promotional and', 'Commercial Film'] } },
    { slug: 'icerik-yonetimi-ve-seo-calismalari', label: { tr: ['İçerik Yönetimi ve', 'SEO Çalışmaları'], en: ['Content Strategy', 'and SEO'] } },
    { slug: 'yapay-zeka', label: { tr: ['Yapay', 'Zeka'], en: ['AI-Powered', 'Solutions'] } },
    { slug: 'reklam-fotografciligi', label: { tr: ['Reklam', 'Fotoğrafçılığı'], en: ['Commercial', 'Photography'] } },
    { slug: 'pr-ve-organizasyon', label: { tr: ['PR ve', 'Organizasyon'], en: ['Public Relations', 'and Events'] } },
]

export function ServicesGrid({ locale }: { locale: Locale }) {
    const title = findNav(mainNav, '/neler-yapiyoruz').label[locale]
    const [subtitle, ...paragraphs] = whatWeDoIntroParagraphs(locale)

    return (
        <section
            id="neler-yapiyoruz"
            className="panel bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] bg-black text-white md:flex md:items-end"
        >
            <PanelBrand />
            <Reveal className="relative z-10 w-auto max-w-[calc(100vw-2rem)] px-4 py-12 md:w-[min(1000px,calc(100vw-7rem))] md:max-w-none md:px-0 md:pt-[200px] md:pb-0 md:mb-[clamp(1rem,11vh,100px)] md:ml-[clamp(1rem,10.5vw,150px)]">
                <h2 className="divider-line w-full pb-0 text-[24px] leading-[30px] text-brand uppercase md:pl-[100px] md:text-[32px]">
                    {title}
                </h2>
                <div className="mt-4 md:max-w-[850px] md:pl-[100px]">
                    <p className="text-base text-white text-[23px]">{subtitle}</p>
                    <LeadParagraphs
                        paragraphs={paragraphs}
                        leadLine={(_lines, i) => whatWeDoLeadLines[i] ?? []}
                        className="mt-3 space-y-3 text-[13px] leading-6 text-muted md:text-base"
                    />
                </div>
                <ul className="mt-[35px] hidden w-[min(1300px,calc(100vw-260px))] grid-cols-8 md:grid md:pl-0 lg:ml-[100px]">
                    {WORK_LIST.map(({ slug, label }) => (
                        <li key={slug} className="border-brand border-l-2">
                            <Link
                                href={`/${slug}`}
                                className="block pl-[5px] text-base leading-[26px] text-[#ccc] transition-colors hover:text-white"
                            >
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
