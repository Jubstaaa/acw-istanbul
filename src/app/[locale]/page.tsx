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

            <TeamGrid
                locale={locale}
                subtitle={
                    locale === 'en'
                        ? "In the industry, ACW's accomplished team members have become whole through their skills and ideas."
                        : "Sektörde ACW'nin başarılı çalışanları, becerileri ve fikirleriyle bütün olmuşlardır."
                }
            />

            <section className="bg-ink-950 bg-dots py-16 text-center text-white md:py-24">
                <div className="container-x">
                    <Reveal className="mx-auto max-w-3xl">
                        <h2 className="divider-line mx-auto table pb-3 text-[24px] leading-[30px] text-brand uppercase md:text-[32px]">
                            {locale === 'en' ? 'Philosophy' : 'Felsefemiz'}
                        </h2>
                        <p className="mt-8 text-2xl leading-snug md:text-[32px] md:leading-[48px]">
                            {pick(content.home.philosophyQuote, locale)}
                        </p>
                        <p className="text-brand-gold mt-6 text-[13px] font-semibold tracking-wide uppercase">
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
