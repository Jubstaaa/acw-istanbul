import { getLocale, getTranslations } from 'next-intl/server'

import { FaqAccordion } from '@/components/faq-accordion/faq-accordion'
import { JsonLd } from '@/components/json-ld/json-ld'
import { TeamGrid } from '@/components/team-grid/team-grid'
import type { Locale } from '@/i18n/routing'
import { content, pick } from '@/lib/content'
import { videoSchema } from '@/lib/schema'

import { Hero } from './hero'
import { Philosophy } from './philosophy'
import { PhilosophyQuote } from './philosophy-quote'
import { ReferenceMarquee } from './reference-marquee'
import { ServicesGrid } from './services-grid'

export async function HomeView() {
    const locale = (await getLocale()) as Locale
    const t = await getTranslations('home')

    const faqItems = content.faq
        .map(f => ({ a: pick(f.a, locale), q: pick(f.q, locale) }))
        .filter(f => f.q && f.a)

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

            <Hero />

            <TeamGrid subtitle={t('teamSubtitle')} />

            <PhilosophyQuote />

            <Philosophy />

            <div aria-hidden="true" className="bg-dots h-[281px]" />

            <ServicesGrid />

            <div aria-hidden="true" className="bg-dots h-[281px]" />

            <ReferenceMarquee />

            <div aria-hidden="true" className="bg-dots h-[281px]" />

            <FaqAccordion items={faqItems} variant="panel" />

            <div aria-hidden="true" className="bg-dots h-[281px]" />
        </>
    )
}
