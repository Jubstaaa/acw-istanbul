import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'
import { teamSchema } from '@/lib/schema'
import teamData from '@/content/team.json'
import { JsonLd } from '@/components/seo/json-ld'
import { PageHero } from '@/components/layout/page-hero'
import { TeamGrid } from '@/components/sections/team-grid'
import { CTA } from '@/components/sections/cta'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    return {
        title: locale === 'en' ? 'Team' : 'Ekip',
        description:
            locale === 'en'
                ? 'Meet the creative team behind ACW İstanbul — strategists, designers, developers and filmmakers.'
                : 'ACW İstanbul’un yaratıcı ekibiyle tanışın — stratejist, tasarımcı, yazılımcı ve film ekibi.',
        alternates: localizedAlternates(locale as Locale, '/ekip'),
    }
}

const SUBTITLE = {
    tr: 'Yaratıcı beyinler, stratejik düşünürler.',
    en: 'Creative minds, strategic thinkers.',
}

export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)

    return (
        <>
            <JsonLd data={teamSchema(locale, teamData)} />
            <PageHero title={locale === 'en' ? 'Our Creative Team' : 'Yaratıcı Ekibimiz'} />
            <TeamGrid
                locale={locale}
                title={locale === 'en' ? 'Our Team' : 'Ekibimiz'}
                subtitle={SUBTITLE[locale]}
                variant="cards"
            />
            <CTA locale={locale} />
        </>
    )
}
