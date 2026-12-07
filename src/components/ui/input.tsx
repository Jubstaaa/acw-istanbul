import type * as React from 'react'

import { cn } from 'cn'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
    return (
        <input
            className={cn(
                'border-ink-900/15 text-ink-900 placeholder:text-ink-400 focus-visible:border-brand focus-visible:ring-brand/10 aria-invalid:border-destructive w-full min-w-0 rounded-xl border bg-white px-4 py-3.5 text-[0.95rem] transition-colors outline-none file:inline-flex file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-50',
                className
            )}
            data-slot="input"
            type={type}
            {...props}
        />
    )
}

export { Input }
