import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'
import { content, pick, pickList } from '@/lib/content'
import { PageHero } from '@/components/layout/page-hero'
import { SubpagePanel } from '@/components/layout/subpage-panel'
import { Button } from '@/components/ui/button'
import { LeadParagraphs } from '@/components/ui/lead-paragraphs'
import { CTA } from '@/components/sections/cta'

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
                <LeadParagraphs
                    paragraphs={paragraphs}
                    className="space-y-5 text-[15px] leading-[1.6] font-light text-white/85 md:text-[17px]"
                    leadClassName="text-brand block font-bold"
                />

                <div className="from-brand to-brand-gold text-ink-900 mt-8 inline-flex flex-col items-center gap-0.5 rounded-full bg-gradient-to-r px-6 py-3 text-center text-sm font-extrabold uppercase md:px-9 md:text-base">
                    {pick(content.about.badge, locale)
                        .split('\n')
                        .map((line, i) => (
                            <span key={i}>{line}</span>
                        ))}
                </div>

                <div className="mt-10 flex flex-wrap gap-4">
                    <Link href="/referanslar">
                        <Button size="lg">{locale === 'en' ? 'SEE OUR WORK' : 'İŞLERİMİZİ GÖRÜN'}</Button>
                    </Link>
                    <Link href="/insan-kaynaklari">
                        <Button
                            size="lg"
                            variant="ghost"
                            className="border-2 border-white text-white hover:bg-white hover:text-ink-900"
                        >
                            {locale === 'en' ? 'JOIN US' : 'BİZE KATILIN'}
                        </Button>
                    </Link>
                </div>
            </SubpagePanel>

            <CTA locale={locale} />
        </>
    )
}
