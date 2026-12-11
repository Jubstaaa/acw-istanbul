'use client'

import { reportRenderError } from '@jubstaa/glitchtip/next'
import { useTranslations } from 'next-intl'
import { useEffect } from 'react'

import { Button } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'

export default function ErrorPage({
    error,
    retry,
}: {
    error: unknown
    retry: () => void
}) {
    useEffect(() => {
        console.error(error)
        reportRenderError(error)
    }, [error])
    const t = useTranslations('error')
    return (
        <section className="container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
            <h1 className="text-ink-900 text-2xl font-bold">{t('title')}</h1>
            <p className="text-ink-600 mt-3 max-w-md">{t('text')}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button onClick={retry} type="button">
                    {t('retry')}
                </Button>
                <Link
                    className="text-ink-900 font-semibold underline underline-offset-4"
                    href="/">
                    {t('home')}
                </Link>
            </div>
        </section>
    )
}
