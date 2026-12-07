'use client'

import type * as React from 'react'

import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { Toggle as TogglePrimitive } from 'radix-ui'

const toggleVariants = cva(
    'group/toggle inline-flex items-center gap-1 whitespace-nowrap transition-all outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
    {
        defaultVariants: {
            size: 'default',
            variant: 'default',
        },
        variants: {
            size: {
                default: '',
            },
            variant: {
                default: '',
            },
        },
    }
)

function Toggle({
    className,
    size = 'default',
    variant = 'default',
    ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> &
    VariantProps<typeof toggleVariants>) {
    return (
        <TogglePrimitive.Root
            className={cn(toggleVariants({ className, size, variant }))}
            data-slot="toggle"
            {...props}
        />
    )
}

export { Toggle, toggleVariants }
