'use client'

import { useState } from 'react'

import { useForm } from 'react-hook-form'

import {
    faCircleCheck,
    faPaperclip,
    faPaperPlane,
} from '@fortawesome/free-solid-svg-icons'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLocale } from 'next-intl'

import { FaIcon } from '@/components/ui/fa-icon'
import type { Locale } from '@/i18n/routing'
import { type CareerInput, makeCareerSchema } from '@/lib/career-schema'
import { hrPositions } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const inputClass =
    'w-full rounded-lg border border-ink-900/15 bg-white px-4 py-3.5 text-[0.95rem] text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-brand focus:ring-4 focus:ring-brand/10'

const t = {
    choose: { en: 'Choose File', tr: 'Dosya Seç' },
    cv: { en: 'CV file (Word, PDF, Odt)', tr: 'CV dosyası (Word, PDF, Odt)' },
    email: { en: 'Email', tr: 'E-Posta Adresiniz' },
    error: {
        en: 'Something went wrong. Please try again.',
        tr: 'Bir hata oluştu. Lütfen tekrar deneyin.',
    },
    name: { en: 'Full Name', tr: 'Adınız Soyadınız' },
    noFile: { en: 'No file chosen', tr: 'Dosya seçilmedi' },
    phone: { en: 'Phone', tr: 'Telefon Numaranız' },
    position: { en: 'Position', tr: 'Başvurmak İstediğiniz Pozisyon' },
    select: { en: 'Select...', tr: 'Seçiniz...' },
    sending: { en: 'Sending...', tr: 'Gönderiliyor...' },
    submit: { en: 'Send', tr: 'Gönder' },
    success: {
        en: 'Your application has been received. Thank you.',
        tr: 'Başvurunuz alındı. İlginiz için teşekkür ederiz.',
    },
}

export function CareerForm() {
    const locale = useLocale() as Locale
    const {
        formState: { errors, isSubmitSuccessful, isSubmitting },
        handleSubmit,
        register,
        setError,
    } = useForm<CareerInput>({
        resolver: zodResolver(makeCareerSchema(locale)),
    })

    const [fileName, setFileName] = useState('')
    const cvReg = register('cv')

    const onSubmit = async (values: CareerInput) => {
        const fd = new FormData()
        fd.append('ad', values.ad)
        fd.append('telefon', values.telefon)
        fd.append('email', values.email)
        fd.append('pozisyon', values.pozisyon)
        if (values.cv?.[0]) fd.append('cv', values.cv[0])
        const res = await fetch('/api/careers', { body: fd, method: 'POST' })
        if (!res.ok) setError('root', { message: t.error[locale] })
    }

    if (isSubmitSuccessful && !errors.root) {
        return (
            <div className="border-brand/40 shadow-ink-900/10 flex flex-col items-center justify-center rounded-2xl border bg-white p-10 text-center shadow-xl md:rounded-[28px]">
                <FaIcon
                    className="text-brand-gold size-12"
                    icon={faCircleCheck}
                />
                <p className="text-ink-900 mt-4 text-lg font-semibold">
                    {t.success[locale]}
                </p>
            </div>
        )
    }

    return (
        <form
            className="shadow-ink-900/10 grid gap-5 rounded-2xl bg-white p-6 shadow-xl sm:grid-cols-2 md:rounded-[28px] md:p-10"
            onSubmit={handleSubmit(onSubmit)}>
            <Field error={errors.ad} label={t.name[locale]}>
                <input className={inputClass} {...register('ad')} />
            </Field>
            <Field error={errors.telefon} label={t.phone[locale]}>
                <input
                    className={inputClass}
                    type="tel"
                    {...register('telefon')}
                />
            </Field>
            <Field error={errors.email} label={t.email[locale]}>
                <input
                    className={inputClass}
                    type="email"
                    {...register('email')}
                />
            </Field>
            <Field error={errors.pozisyon} label={t.position[locale]}>
                <select
                    className={cn(inputClass, 'appearance-none')}
                    defaultValue=""
                    {...register('pozisyon')}>
                    <option disabled value="">
                        {t.select[locale]}
                    </option>
                    {hrPositions.map(p => (
                        <option key={p.value} value={p.value}>
                            {p.label[locale]}
                        </option>
                    ))}
                </select>
            </Field>

            <Field
                className="sm:col-span-2"
                error={errors.cv}
                label={t.cv[locale]}>
                <label className="border-ink-900/15 flex cursor-pointer items-center gap-3 rounded-lg border bg-white p-2 pr-4">
                    <span className="bg-ink-900 hover:bg-ink-800 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors">
                        <FaIcon className="size-4" icon={faPaperclip} />
                        {t.choose[locale]}
                    </span>
                    <span
                        className={cn(
                            'truncate text-sm',
                            fileName ? 'text-ink-900' : 'text-ink-400'
                        )}>
                        {fileName || t.noFile[locale]}
                    </span>
                    <input
                        accept=".pdf,.doc,.docx,.odt"
                        className="sr-only"
                        type="file"
                        {...cvReg}
                        onChange={e => {
                            cvReg.onChange(e)
                            setFileName(e.target.files?.[0]?.name ?? '')
                        }}
                    />
                </label>
            </Field>

            <div className="sm:col-span-2">
                <button
                    className="bg-ink-900 hover:bg-ink-800 inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold tracking-wide text-white uppercase transition-colors disabled:opacity-60"
                    disabled={isSubmitting}
                    type="submit">
                    {isSubmitting ? t.sending[locale] : t.submit[locale]}
                    {!isSubmitting && (
                        <FaIcon className="size-4" icon={faPaperPlane} />
                    )}
                </button>
                {errors.root && (
                    <p className="mt-3 text-center text-sm text-red-600">
                        {errors.root.message}
                    </p>
                )}
            </div>
        </form>
    )
}

function Field({
    children,
    className,
    error,
    label,
}: {
    children: React.ReactNode
    className?: string
    error?: { message?: string }
    label: string
}) {
    return (
        <label className={cn('flex flex-col gap-2', className)}>
            <span className="text-ink-800 text-sm font-medium">{label}</span>
            {children}
            {error && (
                <span className="text-xs text-red-600">{error.message}</span>
            )}
        </label>
    )
}
