import { setRequestLocale } from 'next-intl/server'
import { faQuoteLeft, faQuoteRight } from '@fortawesome/free-solid-svg-icons'
import type { Locale } from '@/i18n/routing'
import { content, pick } from '@/lib/content'
import { FaIcon } from '@/components/ui/fa-icon'
import { videoSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/json-ld'
import { Hero } from '@/components/sections/hero'
import { TeamGrid } from '@/components/sections/team-grid'
import { Philosophy } from '@/components/sections/philosophy'
import { ServicesGrid } from '@/components/sections/services-grid'
import { ReferenceMarquee } from '@/components/sections/reference-marquee'
import { FaqAccordion } from '@/components/sections/faq-accordion'

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)

    // Legacy homepage keeps the numbered questions ("1. ACW İstanbul hangi
    // hizmetleri sunuyor?") — only the standalone FAQ page strips them.
    const faqItems = content.faq
        .map((f) => ({ q: pick(f.q, locale), a: pick(f.a, locale) }))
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
            {/* Legacy fixed İstanbul video behind the whole homepage — the
                transparent dots bands (Felsefemiz + spacers) reveal it as a
                parallax background, matching the old site. Opaque dark panels
                cover it. */}
            <video
                className="pointer-events-none fixed inset-0 -z-10 h-full w-full object-cover"
                poster="/media/video/istanbul-reklam-ajanslari.webp"
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
            >
                <source src="/media/video/istanbul.mp4" type="video/mp4" />
            </video>

            <Hero locale={locale} />

            <TeamGrid
                locale={locale}
                subtitle={
                    locale === 'en'
                        ? "In the industry, ACW's accomplished team members have become whole through their skills and ideas."
                        : "Sektörde ACW'nin başarılı çalışanları, becerileri ve fikirleriyle bütün olmuşlardır."
                }
            />

            {/* Legacy `section.transparent` — the Felsefemiz block sits ON the
                light dots.png band (white text, yellow tail on the subtitle,
                quote marks around the blockquote), NOT on a dark panel. */}
            <section className="bg-dots py-[100px] text-center text-white">
                <div className="mx-auto max-w-[1000px] px-4">
                    <h2 className="mx-auto table bg-[url('/assets/images/divider.png')] bg-left bg-repeat-x pt-[15px] text-[24px] leading-[45px] md:text-[32px]">
                        {locale === 'en' ? 'Philosophy' : 'Felsefemiz'}
                    </h2>
                    <p className="mt-[15px] text-base leading-[26px]">
                        {locale === 'en' ? (
                            <>
                                Creativity leads to design, design to performance,{' '}
                                <span className="text-[#fd0]">performance leads to success!</span>
                            </>
                        ) : (
                            <>
                                Yaratıcılık tasarıma, tasarım performansa,{' '}
                                <span className="text-[#fd0]">performans başarıya götürür!</span>
                            </>
                        )}
                    </p>
                    <blockquote className="my-[15px] text-2xl leading-[36px] md:text-[32px] md:leading-[48px]">
                        <FaIcon icon={faQuoteLeft} className="relative -top-[15px] mr-2 text-[1.2em]" />
                        {locale === 'en'
                            ? 'No sir, we can’t make your logo a bit bigger!'
                            : 'Hayır efendim, logonuzu bir tık büyütemeyiz!'}
                        <FaIcon icon={faQuoteRight} className="relative -bottom-[20px] ml-2 text-[1.2em]" />

                        <span className="block text-base leading-12">ACW - CREATİVE DİRECTOR - CÜNEYT ŞEKERCİ</span>
                    </blockquote>
                </div>
            </section>

            <Philosophy locale={locale} />

            <div aria-hidden="true" className="bg-dots h-[281px]" />

            <ServicesGrid locale={locale} />

            <div aria-hidden="true" className="bg-dots h-[281px]" />

            <ReferenceMarquee locale={locale} />

            <div aria-hidden="true" className="bg-dots h-[281px]" />

            <FaqAccordion locale={locale} items={faqItems} variant="panel" />

            <div aria-hidden="true" className="bg-dots h-[281px]" />
        </>
    )
}
