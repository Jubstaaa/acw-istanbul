import type { ReactNode } from 'react'

import { getLocale } from 'next-intl/server'
import { preload } from 'react-dom'

import { Link } from '@/i18n/navigation'
import { cdnStatic } from '@/lib/cdn'
import { cn } from '@/lib/utils'

interface PageHeroProps {
    children?: ReactNode
    className?: string
    description?: string
    title: string
    titleClassName?: string
}

const breadcrumbCopy = {
    en: { current: 'Details', home: 'Home' },
    tr: { current: 'Detay', home: 'Anasayfa' },
}

export async function PageHero({
    children,
    className,
    description,
    title,
    titleClassName,
}: PageHeroProps) {
    const locale = (await getLocale()) as keyof typeof breadcrumbCopy
    const t = breadcrumbCopy[locale]
    const poster = cdnStatic('media/video/istanbul-reklam-ajanslari.webp')
    preload(poster, { as: 'image', fetchPriority: 'high' })

    return (
        <section
            className={cn(
                'bg-ink-900 relative flex min-h-[440px] flex-col justify-center overflow-hidden text-white',
                className
            )}>
            <video
                autoPlay
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                loop
                muted
                playsInline
                poster={poster}
                preload="none">
                <source
                    src={cdnStatic('media/video/istanbul.mp4')}
                    type="video/mp4"
                />
            </video>
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(45deg,rgba(16,20,23,0.9)_30%,rgba(26,30,34,0.6)_100%)]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#222]" />

            <div className="relative container pt-36 pb-8 min-[1680px]:pt-[200px] min-[1680px]:pb-[150px] md:pt-[150px] md:pb-[50px]">
                <h1
                    className={cn(
                        'text-brand font-display text-2xl font-black tracking-tight uppercase md:text-[41.6px] md:leading-[49.92px]',
                        titleClassName
                    )}>
                    {title}
                </h1>
                <nav
                    aria-label="breadcrumb"
                    className="mt-3 flex items-center gap-2 text-sm md:mt-4">
                    <Link
                        className="text-white/70 transition-colors hover:text-white"
                        href="/">
                        {t.home}
                    </Link>
                    <span className="text-white/30">/</span>
                    <span className="text-brand font-semibold">
                        {t.current}
                    </span>
                </nav>
                {description && (
                    <p className="text-ink-200 mt-6 max-w-2xl text-lg leading-relaxed">
                        {description}
                    </p>
                )}
                {children}
            </div>
        </section>
    )
}
