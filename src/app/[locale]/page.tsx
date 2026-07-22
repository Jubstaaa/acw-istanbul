import { setRequestLocale } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'
import { HomeView } from '@/views/home/home'

export const revalidate = 3600

export default async function HomePage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    setRequestLocale(locale as Locale)

    return <HomeView />
}
