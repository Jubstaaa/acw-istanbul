import { cn } from '@/lib/utils'

interface LogoProps {
    className?: string
    onDark?: boolean
}

export function Logo({ className, onDark = false }: LogoProps) {
    return (
        <span
            className={cn(
                'font-display text-2xl leading-none font-bold tracking-tight',
                onDark ? 'text-white' : 'text-ink-900',
                className
            )}
        >
            ACW<span className="text-brand">.</span>
            <span className="text-ink-400 ml-1 align-top text-[0.6rem] font-semibold tracking-[0.25em] uppercase">
                İstanbul
            </span>
        </span>
    )
}
