import { getLocale, getTranslations } from 'next-intl/server'

import { FaqAccordion } from '@/components/faq-accordion/faq-accordion'
import { JsonLd } from '@/components/json-ld/json-ld'
import { TeamGrid } from '@/components/team-grid/team-grid'
import type { Locale } from '@/i18n/routing'
import { getFaq, getSiteSettings } from '@/lib/cms'
import { videoSchema } from '@/lib/schema'

import { Hero } from './hero'
import { Philosophy } from './philosophy'
import { PhilosophyQuote } from './philosophy-quote'
import { ReferenceMarquee } from './reference-marquee'
import { ServicesGrid } from './services-grid'

export async function HomeView() {
    const locale = (await getLocale()) as Locale
    const t = await getTranslations('home')

    const faqItems = await getFaq(locale)
    const settings = await getSiteSettings()

    return (
        <>
            <JsonLd
                data={videoSchema({
                    contentUrl: '/media/video/istanbul.mp4',
                    description: t('videoDescription'),
                    name: 'ACW İstanbul — Creative Workshop',
                    thumbnail: '/media/video/istanbul-reklam-ajanslari.webp',
                    uploadDate: '2023-01-01T00:00:00+03:00',
                })}
            />

            <video
                autoPlay
                loop
                muted
                playsInline
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 h-full w-full object-cover"
                poster="/media/video/istanbul-reklam-ajanslari.webp"
                preload="none">
                <source src="/media/video/istanbul.mp4" type="video/mp4" />
            </video>

            <div className="flex flex-col">
                <div className="order-1 md:order-1">
                    <Hero
                        mapUrl={settings.contact.mapUrl}
                        socials={settings.socials}
                    />
                </div>

                <div className="order-2 md:order-4">
                    <Philosophy />
                </div>

                <div className="order-3 md:order-3">
                    <PhilosophyQuote />
                </div>

                <div className="order-4 md:order-6">
                    <ServicesGrid />
                </div>

                <div
                    aria-hidden="true"
                    className="bg-dots order-5 h-[281px] md:order-5"
                />

                <div className="order-6 md:order-2">
                    <TeamGrid subtitle={t('teamSubtitle')} />
                </div>

                <div
                    aria-hidden="true"
                    className="bg-dots order-7 h-[281px] md:order-7"
                />

                <div className="order-8 md:order-8">
                    <ReferenceMarquee />
                </div>

                <div
                    aria-hidden="true"
                    className="bg-dots order-9 h-[281px] md:order-9"
                />

                <div className="order-10 md:order-10 fqe">
                    <FaqAccordion items={faqItems} variant="panel" />
                </div>

                <div
                    aria-hidden="true"
                    className="bg-dots order-11 h-[281px] md:order-11"
                />
            </div>
        </>
    )
}
