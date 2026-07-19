import type { ComponentProps } from 'react'

import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-50',
    {
        defaultVariants: { size: 'md', variant: 'primary' },
        variants: {
            size: {
                lg: 'h-14 px-8 text-base',
                md: 'h-11 px-6 text-[0.95rem]',
                sm: 'h-9 px-4 text-sm',
            },
            variant: {
                ghost: 'text-ink-900 hover:bg-ink-900/5',
                ink: 'bg-ink-900 text-white hover:bg-ink-800',
                outline:
                    'border border-ink-900/20 text-ink-900 hover:border-ink-900 hover:bg-ink-900 hover:text-white',
                primary: 'bg-brand text-brand-foreground hover:bg-brand-600',
                onDark: 'bg-white text-ink-900 hover:bg-brand',
            },
        },
    }
)

export interface ButtonProps
    extends ComponentProps<'button'>, VariantProps<typeof buttonVariants> {}

export function Button({ className, size, variant, ...props }: ButtonProps) {
    return (
        <button
            className={cn(buttonVariants({ size, variant }), className)}
            {...props}
        />
    )
}

export { buttonVariants }
