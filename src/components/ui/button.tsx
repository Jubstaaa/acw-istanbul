import type * as React from 'react'

import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { Slot } from 'radix-ui'

const buttonVariants = cva(
    'inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold tracking-tight whitespace-nowrap transition-all duration-200 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
    {
        defaultVariants: {
            size: 'default',
            variant: 'default',
        },
        variants: {
            size: {
                'default': 'h-11 px-6 text-[0.95rem]',
                'icon-sm': 'size-8',
                'lg': 'h-14 px-8 text-base',
                'sm': 'h-9 px-4 text-sm',
            },
            variant: {
                default: 'bg-brand text-brand-foreground hover:bg-brand-600',
                ghost: 'text-ink-900 hover:bg-ink-900/5',
                ink: 'bg-ink-900 text-white hover:bg-ink-800',
                onDark: 'bg-white text-ink-900 hover:bg-brand',
                outline:
                    'border border-ink-900/20 text-ink-900 hover:border-ink-900 hover:bg-ink-900 hover:text-white',
            },
        },
    }
)

function Button({
    asChild = false,
    className,
    size = 'default',
    variant = 'default',
    ...props
}: React.ComponentProps<'button'> &
    VariantProps<typeof buttonVariants> & {
        asChild?: boolean
    }) {
    const Comp = asChild ? Slot.Root : 'button'

    return (
        <Comp
            className={cn(buttonVariants({ className, size, variant }))}
            data-size={size}
            data-slot="button"
            data-variant={variant}
            {...props}
        />
    )
}

export { Button, buttonVariants }
