import { setRequestLocale } from 'next-intl/server'

import { WelcomePopup } from '@/components/welcome-popup/welcome-popup'
import type { Locale } from '@/i18n/routing'
import { HomeView } from '@/views/home/home'

// Build aşamasında statik prerender sorunlarını önlemek için dinamik yapıyoruz
export const dynamic = 'force-dynamic'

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
