import { getLocale, getTranslations } from 'next-intl/server'

import { PageHero } from '@/components/layout/page-hero'
import { TeamGrid } from '@/components/sections/team-grid'
import { JsonLd } from '@/components/seo/json-ld'
import teamData from '@/content/team.json'
import type { Locale } from '@/i18n/routing'
import { teamSchema } from '@/lib/schema'

export async function TeamView() {
    const locale = (await getLocale()) as Locale
    const t = await getTranslations('team')

    return (
        <>
            <JsonLd data={teamSchema(locale, teamData)} />
            <PageHero title={t('heroTitle')} />
            <TeamGrid
                subtitle={t('subtitle')}
                title={t('gridTitle')}
                variant="cards"
            />
        </>
    )
}
