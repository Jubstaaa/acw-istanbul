import { setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { cleanFaqQuestion, content, pick, pickList } from '@/lib/content'
import { videoSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/json-ld'
import { Hero } from '@/components/sections/hero'
import { ReferenceMarquee } from '@/components/sections/reference-marquee'
import { ServicesGrid } from '@/components/sections/services-grid'
import { Philosophy } from '@/components/sections/philosophy'
import { TeamGrid } from '@/components/sections/team-grid'
import { FaqAccordion } from '@/components/sections/faq-accordion'
import { CTA } from '@/components/sections/cta'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/ui/reveal'

const H = {
    about: { tr: 'Biz Kimiz', en: 'About Us' },
    whatWeDo: { tr: 'Neler Yapıyoruz', en: 'What We Do' },
    team: { tr: 'Ekip', en: 'Team' },
    references: { tr: 'Referanslar', en: 'References' },
    faq: { tr: 'Sıkça Sorulan Sorular', en: 'FAQ' },
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)

    const aboutParas = pickList(content.about.paragraphs, locale)
    const faqItems = content.faq
        .map((f) => ({ q: cleanFaqQuestion(pick(f.q, locale)), a: pick(f.a, locale) }))
        .filter((f) => f.q && f.a)

    return (
        <>
            <JsonLd
                data={videoSchema({
                    name:
                        locale === 'en'
                            ? 'ACW İstanbul — Creative Workshop'
                            : 'ACW İstanbul — Creative Workshop',
                    description:
                        locale === 'en'
                            ? 'ACW İstanbul advertising agency showreel.'
                            : 'ACW İstanbul reklam ajansı tanıtım videosu.',
                    thumbnail: '/media/video/istanbul-reklam-ajanslari.webp',
                    contentUrl: '/media/video/istanbul.mp4',
                    uploadDate: '2023-01-01T00:00:00+03:00',
                })}
            />
            {/* Original order: hero → team → philosophy → about → what we do → references → faq → contact */}
            <Hero locale={locale} />

            <section className="container-x py-20 md:py-24">
                <SectionHeading title={H.team[locale]} align="center" className="mb-14" />
                <TeamGrid locale={locale} />
            </section>

            <Philosophy locale={locale} />

            <section className="container-x py-20 md:py-24">
                <SectionHeading title={H.about[locale]} className="mb-10" />
                <div className="prose-acw max-w-3xl whitespace-pre-line">
                    {aboutParas.map((p, i) => (
                        <Reveal key={i} y={14}>
                            <p>{p}</p>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="border-y border-ink-900/10 bg-paper-200/40 py-20 md:py-24">
                <div className="container-x">
                    <SectionHeading
                        title={H.whatWeDo[locale]}
                        description={pick(content.home.whatWeDoIntro, locale)}
                        className="mb-14"
                    />
                    <ServicesGrid locale={locale} />
                </div>
            </section>

            <section className="py-20 md:py-24">
                <div className="container-x">
                    <SectionHeading title={H.references[locale]} align="center" className="mb-14" />
                </div>
                <ReferenceMarquee />
            </section>

            <section className="container-x py-20 md:py-24">
                <div className="mx-auto max-w-3xl">
                    <SectionHeading title={H.faq[locale]} align="center" className="mb-12" />
                    <FaqAccordion items={faqItems} />
                </div>
            </section>

            <CTA locale={locale} />
        </>
    )
}
