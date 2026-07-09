import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface PageHeroProps {
    kicker?: string
    title: string
    description?: string
    children?: ReactNode
    className?: string
}

export function PageHero({ kicker, title, description, children, className }: PageHeroProps) {
    return (
        <section className={cn('bg-ink-950 relative -mt-18 overflow-hidden text-white', className)}>
            <div className="bg-brand/10 pointer-events-none absolute -top-32 -right-32 size-[32rem] rounded-full blur-[110px]" />
            <div className="container-x relative pt-36 pb-20 md:pt-44 md:pb-28">
                {kicker && (
                    <div className="text-brand mb-4 inline-flex items-center gap-2 text-sm font-semibold tracking-[0.18em] uppercase">
                        <span className="bg-brand h-px w-8" />
                        {kicker}
                    </div>
                )}
                <h1 className="display-title font-display max-w-3xl font-bold">{title}</h1>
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
