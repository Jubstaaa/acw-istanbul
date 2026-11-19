import { setRequestLocale } from 'next-intl/server'

import { HomeView } from '@/app/[locale]/_components/home/home'
import { WelcomePopup } from '@/app/[locale]/_components/home/welcome-popup'
import type { Locale } from '@/i18n/routing'

export default async function HomePage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    setRequestLocale(locale as Locale)

    return (
        <>
            {false && <WelcomePopup />}
            <HomeView />
        </>
    )
}
