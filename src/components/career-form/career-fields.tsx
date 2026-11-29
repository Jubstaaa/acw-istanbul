'use client'

import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import type { UseFormRegisterReturn } from 'react-hook-form'

import { faChevronDown, faFileArrowUp } from '@fortawesome/free-solid-svg-icons'
import { useTranslations } from 'next-intl'
import { useState } from 'react'

import { FaIcon } from '@/components/ui/fa-icon'
import { cn } from '@/lib/utils'

export const inputClass =
    'w-full rounded-xl border border-ink-900/15 bg-white px-4 py-3.5 text-[0.95rem] text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-brand focus:ring-4 focus:ring-brand/10'

interface FieldProps {
    children: React.ReactNode
    className?: string | undefined
    error?: undefined | { message?: string | undefined }
    icon?: IconDefinition | undefined
    label: string
}

interface FileDropProps {
    accept: string
    children?: React.ReactNode | undefined
    error?: undefined | { message?: string }
    hint: string
    label: string
    registration: UseFormRegisterReturn
}

interface SelectProps extends UseFormRegisterReturn {
    children: React.ReactNode
    placeholder: string
}

export function Field({ children, className, error, icon, label }: FieldProps) {
    return (
        <label className={cn('flex flex-col gap-2', className)}>
            <FieldLabel icon={icon} label={label} />
            {children}
            {error && (
                <span className="text-xs text-red-600">{error.message}</span>
            )}
        </label>
    )
}

export function FileDrop({
    accept,
    children,
    error,
    hint,
    label,
    registration,
}: FileDropProps) {
    const t = useTranslations('careers')
    const [fileName, setFileName] = useState('')

    return (
        <div className="flex flex-col gap-2">
            <FieldLabel icon={faFileArrowUp} label={label} />
            <div
                className={cn(
                    'flex flex-1 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-5 text-center',
                    error ? 'border-red-500' : 'border-ink-900/15'
                )}>
                <label className="hover:bg-ink-900/5 flex w-full cursor-pointer flex-col items-center rounded-lg p-2 transition-colors">
                    <span className="text-ink-400 text-[11px] font-bold uppercase">
                        {hint}
                    </span>
                    <span className="text-ink-900 max-w-full truncate text-sm font-semibold">
                        {fileName || t('choose')}
                    </span>
                    {!fileName && (
                        <span className="text-ink-400 text-xs">
                            {t('noFile')}
                        </span>
                    )}
                    <input
                        accept={accept}
                        className="sr-only"
                        type="file"
                        {...registration}
                        onChange={e => {
                            void registration.onChange(e)
                            setFileName(e.target.files?.[0]?.name ?? '')
                        }}
                    />
                </label>
                {children}
            </div>
            {error && (
                <span className="text-xs text-red-600">{error.message}</span>
            )}
        </div>
    )
}

export function Select({
    children,
    placeholder,
    ...registration
}: SelectProps) {
    return (
        <div className="relative">
            <select
                className={cn(
                    inputClass,
                    'cursor-pointer appearance-none pr-10'
                )}
                defaultValue=""
                {...registration}>
                <option disabled value="">
                    {placeholder}
                </option>
                {children}
            </select>
            <FaIcon
                className="text-ink-400 pointer-events-none absolute top-1/2 right-4 size-3.5 -translate-y-1/2"
                icon={faChevronDown}
            />
        </div>
    )
}

function FieldLabel({
    icon,
    label,
}: {
    icon?: IconDefinition | undefined
    label: string
}) {
    return (
        <span className="text-ink-800 flex items-center gap-2 text-sm font-medium">
            {icon && <FaIcon className="text-ink-900 size-4" icon={icon} />}
            {label}
        </span>
    )
}
