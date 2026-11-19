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
                    contentUrl:
                        'https://acw.fra1.cdn.digitaloceanspaces.com/static/media/video/istanbul.mp4',
                    description: t('videoDescription'),
                    name: 'ACW İstanbul — Creative Workshop',
                    thumbnail:
                        'https://acw.fra1.cdn.digitaloceanspaces.com/static/media/video/istanbul-reklam-ajanslari.webp',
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
                poster="https://acw.fra1.cdn.digitaloceanspaces.com/static/media/video/istanbul-reklam-ajanslari.webp"
                preload="none">
                <source
                    src="https://acw.fra1.cdn.digitaloceanspaces.com/static/media/video/istanbul.mp4"
                    type="video/mp4"
                />
            </video>

            {/* Source order is the display order on every breakpoint — the
                order-* overrides are gone so mobile and desktop stay identical. */}
            <div className="flex flex-col">
                <div>
                    <Hero
                        mapUrl={settings.contact.mapUrl}
                        socials={settings.socials}
                    />
                </div>

                <div>
                    <Philosophy />
                </div>

                <div>
                    <PhilosophyQuote />
                </div>

                <div>
                    <ServicesGrid />
                </div>

                <div aria-hidden="true" className="bg-dots h-[281px]" />

                <div>
                    <TeamGrid subtitle={t('teamSubtitle')} />
                </div>

                <div aria-hidden="true" className="bg-dots h-[281px]" />

                <div>
                    <ReferenceMarquee />
                </div>

                <div aria-hidden="true" className="bg-dots h-[281px]" />

                <div>
                    <FaqAccordion items={faqItems} variant="panel" />
                </div>

                <div aria-hidden="true" className="bg-dots h-[281px]" />
            </div>
        </>
    )
}
