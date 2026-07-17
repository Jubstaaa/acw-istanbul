import { setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { cleanFaqQuestion, content, pick } from '@/lib/content'
import { videoSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/json-ld'
import { Hero } from '@/components/sections/hero'
import { TeamGrid } from '@/components/sections/team-grid'
import { Philosophy } from '@/components/sections/philosophy'
import { ServicesGrid } from '@/components/sections/services-grid'
import { ReferenceMarquee } from '@/components/sections/reference-marquee'
import { FaqAccordion } from '@/components/sections/faq-accordion'
import { Reveal } from '@/components/ui/reveal'

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)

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

            {/* Original order (home.html): #top -> #personel (ekip) -> Felsefemiz quote ->
                #bizkimiz -> #neler-yapiyoruz -> #referanslar -> #sss -> #iletisim.
                #iletisim is the shared SiteFooter (see layout.tsx) — the old site's
                footer/contact block is a single element reused on every page, so the
                homepage doesn't render a second, duplicate contact panel above it. */}
            <Hero locale={locale} />

            <TeamGrid locale={locale} />

            <section className="bg-paper-200/60 py-16 text-center md:py-24">
                <div className="container-x">
                    <Reveal className="mx-auto max-w-2xl">
                        <h2 className="text-ink-600 text-sm font-bold tracking-[0.2em] uppercase">
                            {locale === 'en' ? 'Philosophy' : 'Felsefemiz'}
                        </h2>
                        <blockquote className="text-ink-900 mt-6 text-2xl leading-snug font-semibold italic md:text-3xl">
                            &ldquo;{pick(content.home.philosophyQuote, locale)}&rdquo;
                        </blockquote>
                        <p className="text-ink-500 mt-5 text-xs font-semibold tracking-wide uppercase">
                            {content.home.philosophyAuthor}
                        </p>
                    </Reveal>
                </div>
            </section>

            <Philosophy locale={locale} />

            <ServicesGrid locale={locale} />

            <ReferenceMarquee locale={locale} />

            <FaqAccordion locale={locale} items={faqItems} variant="panel" />
        </>
    )
}
