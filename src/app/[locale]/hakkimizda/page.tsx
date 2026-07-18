import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'
import { content, pick, pickList } from '@/lib/content'
import { PageHero } from '@/components/layout/page-hero'
import { SubpagePanel } from '@/components/layout/subpage-panel'
import { LeadParagraphs } from '@/components/ui/lead-paragraphs'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const l = locale as Locale
    return {
        title: l === 'en' ? 'About' : 'Biz Kimiz',
        description: pickList(content.about.paragraphs, l)[0]?.slice(0, 155),
        alternates: localizedAlternates(locale as Locale, '/hakkimizda'),
    }
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)
    const paragraphs = pickList(content.about.paragraphs, locale)

    return (
        <>
            <PageHero title={locale === 'en' ? 'About Us' : 'Hakkımızda'} />

            <SubpagePanel
                heading={pick(content.about.title, locale)}
                headingClassName="md:text-[50px] md:leading-[45px]"
            >
                {/* Legacy .acw-description — 20px/1.8/300 rgba(255,255,255,.9);
                    only the lead lines of multi-line paragraphs go yellow. */}
                <LeadParagraphs
                    paragraphs={paragraphs}
                    leadLine={(lines) => (lines.length > 1 ? 0 : [])}
                    className="space-y-5 text-[15px] leading-[1.8] font-light text-white/90 md:text-[20px]"
                    leadClassName="text-brand block font-bold"
                />

                {/* Legacy badge — single-line pill, #feec00→#ffc107 gradient. */}
                <div className="text-ink-900 mt-8 inline-flex flex-wrap items-center justify-center gap-x-2 rounded-[100px] bg-[linear-gradient(90deg,#feec00,#ffc107)] px-6 py-3 text-center text-sm font-extrabold uppercase md:mt-[50px] md:px-[35px] md:text-base">
                    {pick(content.about.badge, locale)
                        .split('\n')
                        .map((line, i) => (
                            <span key={i}>{line}</span>
                        ))}
                </div>

                {/* Legacy .acw-main-btn group — 15px radius, 18/45 padding. */}
                <div className="mt-10 flex flex-wrap gap-5 md:mt-[60px]">
                    <Link
                        href="/referanslar"
                        className="bg-brand text-ink-900 inline-block rounded-[15px] px-[45px] py-[18px] text-base font-bold uppercase transition-transform hover:scale-105"
                    >
                        {locale === 'en' ? 'See Our Work' : 'İşlerimizi Görün'}
                    </Link>
                    <button
                        type="button"
                        data-modal="insan-kaynaklari"
                        className="hover:text-ink-900 inline-block rounded-[15px] border-2 border-white px-[45px] py-[18px] text-base font-bold text-white uppercase transition-colors hover:bg-white"
                    >
                        {locale === 'en' ? 'Join Us' : 'Bize Katılın'}
                    </button>
                </div>
            </SubpagePanel>

        </>
    )
}
