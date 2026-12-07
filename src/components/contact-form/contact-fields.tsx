'use client'

import type { LucideIcon } from 'lucide-react'
import type { ComponentProps } from 'react'
import type { FieldError, UseFormRegisterReturn } from 'react-hook-form'

import { cn } from 'cn'
import {
    BriefcaseIcon,
    CheckIcon,
    StarIcon,
    UserIcon,
    UsersRoundIcon,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useId } from 'react'

import { FormField } from '@/components/form-field'
import { Input } from '@/components/ui/input'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { GOALS } from '@/lib/forms/contact-schema'

type BusinessModel = 'B2B' | 'B2C' | 'Her İkisi'

const MODELS: {
    icon: LucideIcon
    label?: 'modelBoth'
    value: BusinessModel
}[] = [
    { icon: BriefcaseIcon, value: 'B2B' },
    { icon: UserIcon, value: 'B2C' },
    { icon: UsersRoundIcon, label: 'modelBoth', value: 'Her İkisi' },
]

const PERKS = ['perk1', 'perk2', 'perk3'] as const

const LABEL_CLASS = 'gap-1 text-sm font-bold text-gray-800'
const CONTROL_CLASS =
    'border-gray-200 text-sm text-gray-900 placeholder:text-gray-400'

export function BusinessModelPicker({
    error,
    onChange,
    value,
}: {
    error?: FieldError | undefined
    onChange: (value: BusinessModel) => void
    value: BusinessModel
}) {
    const t = useTranslations('contactForm')
    const labelId = useId()

    return (
        <div>
            <span
                className="mb-2 block text-sm font-bold text-gray-800"
                id={labelId}>
                {t('businessModel')} <span className="text-red-500">*</span>
            </span>
            <ToggleGroup
                aria-labelledby={labelId}
                className="grid w-full grid-cols-3 gap-2"
                onValueChange={next => {
                    const model = MODELS.find(item => item.value === next)
                    if (model) onChange(model.value)
                }}
                type="single"
                value={value}>
                {MODELS.map(model => {
                    const selected = value === model.value
                    return (
                        <ToggleGroupItem
                            className={cn(
                                'flex cursor-pointer items-center justify-between rounded-xl border px-1.5 py-3 text-xs font-bold whitespace-normal',
                                selected
                                    ? 'border-[#FFDE00] bg-white text-gray-900 shadow-sm ring-1 ring-[#FFDE00]'
                                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                            )}
                            key={model.value}
                            value={model.value}>
                            <span className="flex items-center gap-1">
                                <model.icon
                                    className={cn(
                                        'size-3.5 shrink-0',
                                        selected
                                            ? 'text-gray-900'
                                            : 'text-gray-400'
                                    )}
                                />
                                <span className="text-[11px] font-semibold">
                                    {model.label ? t(model.label) : model.value}
                                </span>
                            </span>
                            {selected ? (
                                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FFDE00] text-[9px] text-white">
                                    ✓
                                </span>
                            ) : (
                                <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-gray-300" />
                            )}
                        </ToggleGroupItem>
                    )
                })}
            </ToggleGroup>
            {error && (
                <span className="mt-1 block text-xs text-red-600">
                    {error.message}
                </span>
            )}
        </div>
    )
}

export function ConsultationPerks() {
    const t = useTranslations('contactForm')

    return (
        <div className="grid items-center gap-4 rounded-2xl border border-[#F2D065]/40 bg-[#FFFDF0] p-5 sm:col-span-2 sm:grid-cols-2">
            <div className="flex items-start gap-3">
                <div className="mt-0.5 text-[#D4AF37]">
                    <StarIcon className="size-5" />
                </div>
                <span className="text-sm font-extrabold whitespace-nowrap text-gray-900">
                    {t('perksTitle')}
                </span>
            </div>
            <div className="space-y-1.5 text-xs font-semibold text-gray-700">
                {PERKS.map(perk => (
                    <div className="flex items-center gap-2" key={perk}>
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#FFDE00] text-[10px] text-white">
                            <CheckIcon className="size-2.5 text-white" />
                        </span>
                        {t(perk)}
                    </div>
                ))}
            </div>
        </div>
    )
}

export function GoalSelect({
    error,
    registration,
}: {
    error?: FieldError | undefined
    registration: UseFormRegisterReturn
}) {
    const t = useTranslations('contactForm')

    return (
        <FormField
            error={error}
            label={<RequiredLabel label={t('goal')} />}
            labelClassName={LABEL_CLASS}>
            {control => (
                <NativeSelect
                    className={cn(
                        CONTROL_CLASS,
                        'focus:border-[#FFDE00] focus:ring-2 focus:ring-[#FFDE00]/20'
                    )}
                    defaultValue=""
                    {...control}
                    {...registration}>
                    <NativeSelectOption disabled value="">
                        {t('goalPlaceholder')}
                    </NativeSelectOption>
                    {GOALS.map(goal => (
                        <NativeSelectOption key={goal.id} value={goal.value}>
                            {t(`goals.${goal.id}`)}
                        </NativeSelectOption>
                    ))}
                </NativeSelect>
            )}
        </FormField>
    )
}

export function IconField({
    className,
    error,
    icon: Icon,
    label,
    ...input
}: ComponentProps<'input'> & {
    error?: FieldError | undefined
    icon: LucideIcon
    label: string
}) {
    return (
        <FormField
            className={className}
            error={error}
            label={<RequiredLabel label={label} />}
            labelClassName={LABEL_CLASS}>
            {control => (
                <div className="relative">
                    <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                        <Icon className="size-4" />
                    </span>
                    <Input
                        className={cn(
                            CONTROL_CLASS,
                            'pr-4 pl-11 focus-visible:border-[#FFDE00] focus-visible:ring-2 focus-visible:ring-[#FFDE00]/20'
                        )}
                        {...control}
                        {...input}
                    />
                </div>
            )}
        </FormField>
    )
}

function RequiredLabel({ label }: { label: string }) {
    return (
        <>
            {label} <span className="text-red-500">*</span>
        </>
    )
}
