import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'
import { content, pick, pickList } from '@/lib/content'
import { PageHero } from '@/components/layout/page-hero'
import { SubpagePanel } from '@/components/layout/subpage-panel'
import { Button } from '@/components/ui/button'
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

            <SubpagePanel heading={pick(content.about.title, locale)}>
                <div className="space-y-5 text-[15px] leading-[1.9] text-white/85 md:text-[17px]">
                    {paragraphs.map((p, i) => {
                        const lines = p.split('\n')
                        if (lines.length > 1) {
                            const [lead, ...rest] = lines
                            return (
                                <p key={i}>
                                    <strong className="text-brand block font-bold">{lead}</strong>
                                    {rest.map((line, j) => (
                                        <span key={j} className="block">
                                            {line}
                                        </span>
                                    ))}
                                </p>
                            )
                        }
                        return <p key={i}>{p}</p>
                    })}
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
