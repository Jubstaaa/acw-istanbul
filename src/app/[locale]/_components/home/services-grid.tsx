'use client'

import { useLocale } from 'next-intl'

import { LeadParagraphs } from '@/components/ui/lead-paragraphs'
import { PanelBrand } from '@/components/ui/panel-brand'
import { Reveal } from '@/components/ui/reveal'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { whatWeDoIntroParagraphs, whatWeDoLeadLines } from '@/lib/content'
import { findNav, mainNav } from '@/lib/site-config'

interface WorkListItem {
    label: Record<Locale, [string, string]>
    slug: string
}

const WORK_LIST: WorkListItem[] = [
    {
        label: {
            en: ['360° Advertising', 'and Management'],
            tr: ['360° Reklam ve', 'Marka Yönetimi'],
        },
        slug: 'neler-yapiyoruz',
    },
    {
        label: {
            en: ['Social Media', 'Management'],
            tr: ['Sosyal Medya', 'Yönetimi'],
        },
        slug: 'sosyal-medya-yonetimi',
    },
    {
        label: {
            en: ['Digital Marketing', '& SEO'],
            tr: ['Dijital', 'Pazarlama'],
        },
        slug: 'meta-google-ads-reklam-yonetimi-ve-seo-calismalari',
    },
    {
        label: {
            en: ['Web Design and', 'E-Commerce'],
            tr: ['Web Sitesi', '& Yazılım'],
        },
        slug: 'web-tasarim-ve-e-ticaret-yazilim',
    },
    {
        label: {
            en: ['Promotional and', 'Commercial Film'],
            tr: ['Tanıtım ve', 'Reklam Filmi'],
        },
        slug: 'tanitim-ve-reklam-filmi',
    },
    {
        label: {
            en: ['AI-Powered', 'Solutions'],
            tr: ['Yapay', 'Zeka'],
        },
        slug: 'yapay-zeka',
    },
    {
        label: {
            en: ['Commercial', 'Photography'],
            tr: ['Reklam', 'Fotoğrafçılığı'],
        },
        slug: 'reklam-fotografciligi',
    },
    {
        label: {
            en: ['Brand Identity', 'and Design'],
            tr: ['Grafik', 'Tasarım'],
        },
        slug: 'grafik-tasarim',
    },
    {
        label: {
            en: ['Public Relations', 'and Events'],
            tr: ['PR ve', 'Organizasyon'],
        },
        slug: 'pr-ve-organizasyon',
    },
]

export function ServicesGrid() {
    const locale = useLocale() as Locale
    const title = findNav(mainNav, '/neler-yapiyoruz').label[locale]
    const [subtitle, ...paragraphs] = whatWeDoIntroParagraphs(locale)

    return (
        <section
            className="panel relative overflow-hidden bg-black bg-[url('https://acw.fra1.cdn.digitaloceanspaces.com/static/assets/images/bg-neler-yapiyoruz.webp')] text-white md:flex md:items-end"
            id="neler-yapiyoruz">
            <PanelBrand />

            <Reveal className="relative z-10 w-full px-4 py-12 pt-[200px] md:mb-[clamp(1rem,11vh,100px)] md:ml-[clamp(1rem,10.5vw,150px)] md:w-[calc(100vw-120px)] md:px-0 md:pb-0">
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

                {/* Sonsuz Akışkan Slider Alanı */}
                <div className="relative mt-[40px] w-full overflow-hidden lg:ml-[100px]">
                    <div className="animate-infinite-scroll flex w-max hover:[animation-play-state:paused]">
                        {[...WORK_LIST, ...WORK_LIST].map(
                            ({ label, slug }, index) => (
                                <div
                                    key={`${slug}-${index}`}
                                    className="border-brand shrink-0 border-l-2 px-6 py-2 transition-colors hover:bg-white/5"
                                    style={{ width: '240px' }}>
                                    <Link
                                        className="block text-sm leading-[22px] font-medium text-[#ccc] transition-colors hover:text-white md:text-base md:leading-[26px]"
                                        href={`/${slug}`}
                                        rel="noopener noreferrer"
                                        target="_blank"
                                        title={`${label[locale][0]} ${label[locale][1]}`}>
                                        <span className="block font-bold text-white">
                                            {label[locale][0]}
                                        </span>
                                        <span className="block text-gray-400">
                                            {label[locale][1]}
                                        </span>
                                    </Link>
                                </div>
                            )
                        )}
                    </div>
                </div>
            </Reveal>

            <style global jsx>{`
                @keyframes infiniteScroll {
                    from {
                        transform: translateX(0);
                    }
                    to {
                        transform: translateX(-50%);
                    }
                }
                .animate-infinite-scroll {
                    display: flex;
                    animation: infiniteScroll 45s linear infinite;
                }
            `}</style>
        </section>
    )
}
