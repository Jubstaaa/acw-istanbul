import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

interface SectionHeadingProps {
    kicker?: string
    title: string
    description?: string
    align?: 'left' | 'center'
    dark?: boolean
    className?: string
}

export function SectionHeading({
    kicker,
    title,
    description,
    align = 'left',
    dark = false,
    className,
}: SectionHeadingProps) {
    return (
        <Reveal className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
            {kicker && (
                <div
                    className={cn(
                        'mb-4 inline-flex items-center gap-2 text-sm font-semibold tracking-[0.18em] uppercase',
                        align === 'center' && 'justify-center',
                        dark ? 'text-brand' : 'text-ink-600'
                    )}
                >
                    <span className="bg-brand h-px w-8" />
                    {kicker}
                </div>
            )}
            <h2 className={cn('display-title font-display', dark ? 'text-white' : 'text-ink-900')}>
                {title}
            </h2>
            {description && (
                <p
                    className={cn(
                        'mt-5 text-lg leading-relaxed',
                        dark ? 'text-ink-200' : 'text-ink-600'
                    )}
                >
                    {description}
                </p>
            )}
        </Reveal>
    )
}
