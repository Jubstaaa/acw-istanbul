import type { ReactNode } from 'react'
import Image from 'next/image'
import { getLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

interface PageHeroProps {
    title: string
    description?: string
    children?: ReactNode
    className?: string
    titleClassName?: string
}

const breadcrumbCopy = {
    tr: { home: 'Anasayfa', current: 'Detay' },
    en: { home: 'Home', current: 'Details' },
}

export async function PageHero({ title, description, children, className, titleClassName }: PageHeroProps) {
    const locale = (await getLocale()) as keyof typeof breadcrumbCopy
    const t = breadcrumbCopy[locale] ?? breadcrumbCopy.tr

    return (
        <section className={cn('bg-ink-950 relative -mt-18 overflow-hidden text-white', className)}>
            <Image
                src="/media/video/istanbul-reklam-ajanslari.webp"
                alt=""
                fill
                priority
                sizes="100vw"
                className="pointer-events-none object-cover"
            />
            <div className="bg-ink-950/75 pointer-events-none absolute inset-0" />

            <div className="container-x relative pt-36 pb-8 md:pb-10">
                <h1
                    className={cn(
                        'font-display text-2xl font-black tracking-tight uppercase md:text-[41.6px] md:leading-[49.92px]',
                        titleClassName
                    )}
                >
                    {title}
                </h1>
                <nav aria-label="breadcrumb" className="mt-3 flex items-center gap-2 text-sm md:mt-4">
                    <Link href="/" className="text-white/70 transition-colors hover:text-white">
                        {t.home}
                    </Link>
                    <span className="text-white/30">/</span>
                    <span className="text-brand font-semibold">{t.current}</span>
                </nav>
                {description && (
                    <p className="text-ink-200 mt-6 max-w-2xl text-lg leading-relaxed">{description}</p>
                )}
                {children}
            </div>
        </section>
    )
}
