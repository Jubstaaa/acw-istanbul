import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { content, pick, pickList } from '@/lib/content'
import { PageHero } from '@/components/layout/page-hero'
import { Stats } from '@/components/sections/stats'
import { CTA } from '@/components/sections/cta'
import { Reveal } from '@/components/ui/reveal'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const l = locale as Locale
    return {
        title: pick(content.about.title, l) || 'Biz Kimiz',
        description: pickList(content.about.paragraphs, l)[0]?.slice(0, 155),
        alternates: { canonical: '/hakkimizda' },
    }
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)
    const paragraphs = pickList(content.about.paragraphs, locale)

    return (
        <>
            <PageHero
                kicker={locale === 'tr' ? 'Biz Kimiz' : 'About Us'}
                title={
                    pick(content.about.title, locale) ||
                    (locale === 'tr' ? 'Biz Kimiz' : 'Who We Are')
                }
                description={pick(content.home.whoWeAre, locale)}
            />

            <section className="container-x py-20 md:py-28">
                <div className="prose-acw mx-auto">
                    {paragraphs.map((p, i) => (
                        <Reveal key={i} y={16}>
                            <p>{p}</p>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="border-ink-900/10 bg-paper-200/50 border-y py-20">
                <div className="container-x">
                    <Stats />
                </div>
            </section>

            <CTA />
        </>
    )
}
