import type { Metadata } from 'next'

import { setRequestLocale } from 'next-intl/server'

import { PageHero } from '@/components/layout/page-hero'
import { TeamGrid } from '@/components/sections/team-grid'
import { JsonLd } from '@/components/seo/json-ld'
import teamData from '@/content/team.json'
import type { Locale } from '@/i18n/routing'
import { teamSchema } from '@/lib/schema'
import { localizedAlternates } from '@/lib/seo'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    return {
        alternates: localizedAlternates(locale as Locale, '/ekip'),
        description:
            locale === 'en'
                ? 'Meet the creative team behind ACW İstanbul — strategists, designers, developers and filmmakers.'
                : 'ACW İstanbul’un yaratıcı ekibiyle tanışın — stratejist, tasarımcı, yazılımcı ve film ekibi.',
        title: locale === 'en' ? 'Team' : 'Ekip',
    }
}

const SUBTITLE = {
    en: 'Creative minds, strategic thinkers.',
    tr: 'Yaratıcı beyinler, stratejik düşünürler.',
}

export default async function TeamPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)

    return (
        <>
            <JsonLd data={teamSchema(locale, teamData)} />
            <PageHero
                title={
                    locale === 'en' ? 'Our Creative Team' : 'Yaratıcı Ekibimiz'
                }
            />
            <TeamGrid
                locale={locale}
                subtitle={SUBTITLE[locale]}
                title={locale === 'en' ? 'Our Team' : 'Ekibimiz'}
                variant="cards"
            />
        </>
    )
}
