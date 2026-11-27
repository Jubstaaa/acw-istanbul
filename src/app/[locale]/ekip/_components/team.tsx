import { getLocale, getTranslations } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'

import { JsonLd } from '@/components/json-ld/json-ld'
import { PageHero } from '@/components/page-hero/page-hero'
import { TeamGrid } from '@/components/team-grid/team-grid'
import { getTeam } from '@/lib/cms'
import { teamSchema } from '@/lib/schema'

export async function TeamView() {
    const locale = (await getLocale()) as Locale
    const t = await getTranslations('team')
    const team = await getTeam(locale)

    return (
        <>
            <JsonLd data={teamSchema(team)} />
            <PageHero title={t('heroTitle')} />
            <TeamGrid
                subtitle={t('subtitle')}
                title={t('gridTitle')}
                variant="cards"
            />
        </>
    )
}
