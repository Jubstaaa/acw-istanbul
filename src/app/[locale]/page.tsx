import { HomeView } from '@/app/[locale]/_components/home/home'
import { applyRequestLocale } from '@/i18n/locale'

export default async function HomePage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    applyRequestLocale(locale)

    return (
        <>
            <HomeView />
        </>
    )
}
