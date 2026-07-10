import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'
import { content, pick, pickList } from '@/lib/content'
import { PageHero } from '@/components/layout/page-hero'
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
            <PageHero title={locale === 'en' ? 'About Us' : pick(content.about.title, locale)} />

            <section className="container-x py-20 md:py-28">
                <div className="prose-acw mx-auto whitespace-pre-line">
                    {paragraphs.map((p, i) => (
                        <Reveal key={i} y={14}>
                            <p>{p}</p>
                        </Reveal>
                    ))}
                </div>
            </section>

            <CTA locale={locale} />
        </>
    )
}
