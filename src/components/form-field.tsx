'use client'

import type { ReactNode } from 'react'

import { cn } from 'cn'
import { useId } from 'react'

import { Field, FieldError, FieldLabel } from '@/components/ui/field'

export interface FormControlProps {
    'aria-describedby': string | undefined
    'aria-invalid': true | undefined
    'id': string
}

export function FormField({
    children,
    className,
    error,
    label,
    labelClassName,
}: {
    children: (control: FormControlProps) => ReactNode
    className?: string | undefined
    error?: undefined | { message?: string | undefined }
    label: ReactNode
    labelClassName?: string | undefined
}) {
    const id = useId()
    const errorId = `${id}-error`

    return (
        <Field className={cn('gap-2', className)}>
            <FieldLabel
                className={cn('leading-normal', labelClassName)}
                htmlFor={id}>
                {label}
            </FieldLabel>
            {children({
                'aria-describedby': error ? errorId : undefined,
                'aria-invalid': error ? true : undefined,
                id,
            })}
            {error ? (
                <FieldError
                    className="text-xs font-medium text-red-600"
                    id={errorId}>
                    {error.message}
                </FieldError>
            ) : null}
        </Field>
    )
}
