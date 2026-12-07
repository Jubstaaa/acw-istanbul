import type * as React from 'react'

import { cn } from 'cn'
import { ChevronDownIcon } from 'lucide-react'

type NativeSelectProps = Omit<React.ComponentProps<'select'>, 'size'> & {
    size?: 'default' | 'sm'
}

function NativeSelect({
    className,
    size = 'default',
    ...props
}: NativeSelectProps) {
    return (
        <div
            className="group/native-select relative w-full has-[select:disabled]:opacity-50"
            data-size={size}
            data-slot="native-select-wrapper">
            <select
                className={cn(
                    'border-ink-900/15 text-ink-900 placeholder:text-ink-400 focus:border-brand focus:ring-brand/10 aria-invalid:border-destructive w-full min-w-0 cursor-pointer appearance-none rounded-xl border bg-white px-4 py-3.5 pr-10 text-[0.95rem] transition-colors outline-none select-none focus:ring-4 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
                    className
                )}
                data-size={size}
                data-slot="native-select"
                {...props}
            />
            <ChevronDownIcon
                aria-hidden="true"
                className="text-ink-400 pointer-events-none absolute top-1/2 right-4 size-3.5 -translate-y-1/2 select-none"
                data-slot="native-select-icon"
            />
        </div>
    )
}

function NativeSelectOptGroup({
    className,
    ...props
}: React.ComponentProps<'optgroup'>) {
    return (
        <optgroup
            className={cn('bg-[Canvas] text-[CanvasText]', className)}
            data-slot="native-select-optgroup"
            {...props}
        />
    )
}

function NativeSelectOption({
    className,
    ...props
}: React.ComponentProps<'option'>) {
    return (
        <option
            className={cn('bg-[Canvas] text-[CanvasText]', className)}
            data-slot="native-select-option"
            {...props}
        />
    )
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption }
