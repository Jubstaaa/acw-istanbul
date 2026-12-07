import { useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'

export default function NotFound() {
    const t = useTranslations('notFound')
    return (
        <section className="container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
            <div className="font-display text-brand text-8xl font-bold">
                404
            </div>
            <h1 className="text-ink-900 mt-4 text-2xl font-bold">
                {t('title')}
            </h1>
            <p className="text-ink-600 mt-3 max-w-md">{t('text')}</p>
            <Button asChild className="mt-8">
                <Link href="/">{t('home')}</Link>
            </Button>
        </section>
    )
}
