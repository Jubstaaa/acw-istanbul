'use client'

import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import type { ComponentProps } from 'react'
import type { FieldError, UseFormRegisterReturn } from 'react-hook-form'

import {
    faBriefcase,
    faCheck,
    faChevronDown,
    faStar,
    faUser,
    faUserGroup,
} from '@fortawesome/free-solid-svg-icons'
import { useTranslations } from 'next-intl'
import { useId } from 'react'

import { FaIcon } from '@/components/ui/fa-icon'
import { GOALS } from '@/lib/forms/contact-schema'
import { cn } from '@/lib/utils'

type BusinessModel = 'B2B' | 'B2C' | 'Her İkisi'

const MODELS: {
    icon: IconDefinition
    label?: 'modelBoth'
    value: BusinessModel
}[] = [
    { icon: faBriefcase, value: 'B2B' },
    { icon: faUser, value: 'B2C' },
    { icon: faUserGroup, label: 'modelBoth', value: 'Her İkisi' },
]

const PERKS = ['perk1', 'perk2', 'perk3'] as const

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

    return (
        <div>
            <span className="mb-2 block text-sm font-bold text-gray-800">
                {t('businessModel')} <span className="text-red-500">*</span>
            </span>
            <div className="grid grid-cols-3 gap-2">
                {MODELS.map(model => {
                    const selected = value === model.value
                    return (
                        <button
                            className={cn(
                                'flex cursor-pointer items-center justify-between rounded-xl border px-1.5 py-3 text-xs font-bold transition-all',
                                selected
                                    ? 'border-[#FFDE00] bg-white text-gray-900 shadow-sm ring-1 ring-[#FFDE00]'
                                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                            )}
                            key={model.value}
                            onClick={() => {
                                onChange(model.value)
                            }}
                            type="button">
                            <div className="flex items-center gap-1">
                                <FaIcon
                                    className={cn(
                                        'size-3.5 shrink-0',
                                        selected
                                            ? 'text-gray-900'
                                            : 'text-gray-400'
                                    )}
                                    icon={model.icon}
                                />
                                <span className="text-[11px] font-semibold">
                                    {model.label ? t(model.label) : model.value}
                                </span>
                            </div>
                            {selected ? (
                                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FFDE00] text-[9px] text-white">
                                    ✓
                                </span>
                            ) : (
                                <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-gray-300" />
                            )}
                        </button>
                    )
                })}
            </div>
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
                    <FaIcon className="size-5" icon={faStar} />
                </div>
                <span className="text-sm font-extrabold whitespace-nowrap text-gray-900">
                    {t('perksTitle')}
                </span>
            </div>
            <div className="space-y-1.5 text-xs font-semibold text-gray-700">
                {PERKS.map(perk => (
                    <div className="flex items-center gap-2" key={perk}>
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#FFDE00] text-[10px] text-white">
                            <FaIcon
                                className="size-2.5 text-white"
                                icon={faCheck}
                            />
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
    const id = useId()

    return (
        <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-gray-800" htmlFor={id}>
                {t('goal')} <span className="text-red-500">*</span>
            </label>
            <div className="relative">
                <select
                    className="w-full cursor-pointer appearance-none rounded-xl border border-gray-200 bg-white py-3.5 pr-10 pl-4 text-sm text-gray-900 transition-all outline-none focus:border-[#FFDE00] focus:ring-2 focus:ring-[#FFDE00]/20"
                    defaultValue=""
                    id={id}
                    {...registration}>
                    <option disabled value="">
                        {t('goalPlaceholder')}
                    </option>
                    {GOALS.map(goal => (
                        <option key={goal.id} value={goal.value}>
                            {t(`goals.${goal.id}`)}
                        </option>
                    ))}
                </select>
                <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-gray-500">
                    <FaIcon className="size-3.5" icon={faChevronDown} />
                </span>
            </div>
            {error && (
                <span className="text-xs font-medium text-red-600">
                    {error.message}
                </span>
            )}
        </div>
    )
}

export function IconField({
    className,
    error,
    icon,
    label,
    ...input
}: ComponentProps<'input'> & {
    error?: FieldError | undefined
    icon: IconDefinition
    label: string
}) {
    return (
        <label className={cn('flex flex-col gap-2', className)}>
            <span className="text-sm font-bold text-gray-800">
                {label} <span className="text-red-500">*</span>
            </span>
            <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                    <FaIcon className="size-4" icon={icon} />
                </span>
                <input
                    className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pr-4 pl-11 text-sm text-gray-900 transition-all outline-none placeholder:text-gray-400 focus:border-[#FFDE00] focus:ring-2 focus:ring-[#FFDE00]/20"
                    {...input}
                />
            </div>
            {error && (
                <span className="text-xs font-medium text-red-600">
                    {error.message}
                </span>
            )}
        </label>
    )
}
