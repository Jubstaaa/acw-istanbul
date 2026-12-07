'use client'

import type { LucideIcon } from 'lucide-react'
import type { UseFormRegisterReturn } from 'react-hook-form'

import { cn } from 'cn'
import { FileUpIcon } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { type ComponentProps, useState } from 'react'

import { type FormControlProps, FormField } from '@/components/form-field'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'

interface FieldProps {
    children: (control: FormControlProps) => React.ReactNode
    className?: string | undefined
    error?: undefined | { message?: string | undefined }
    icon?: LucideIcon | undefined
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

interface SelectProps extends ComponentProps<typeof NativeSelect> {
    placeholder: string
}

export function Field({ children, className, error, icon, label }: FieldProps) {
    return (
        <FormField
            className={className}
            error={error}
            label={<LabelText icon={icon} label={label} />}
            labelClassName="text-ink-800 text-sm font-medium">
            {children}
        </FormField>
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
            <span className="text-ink-800 flex items-center gap-2 text-sm font-medium">
                <LabelText icon={FileUpIcon} label={label} />
            </span>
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

export function Select({ children, placeholder, ...props }: SelectProps) {
    return (
        <NativeSelect defaultValue="" {...props}>
            <NativeSelectOption disabled value="">
                {placeholder}
            </NativeSelectOption>
            {children}
        </NativeSelect>
    )
}

function LabelText({
    icon: Icon,
    label,
}: {
    icon?: LucideIcon | undefined
    label: string
}) {
    return (
        <>
            {Icon && <Icon className="text-ink-900 size-4" />}
            {label}
        </>
    )
}
