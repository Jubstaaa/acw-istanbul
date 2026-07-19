import { getLocale, getTranslations } from 'next-intl/server'

import { JsonLd } from '@/components/json-ld/json-ld'
import { PageHero } from '@/components/page-hero/page-hero'
import { TeamGrid } from '@/components/team-grid/team-grid'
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
