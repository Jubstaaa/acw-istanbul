'use client'

import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { Send, CheckCircle2, FileText } from 'lucide-react'
import { contactSchema, type ContactInput } from '@/lib/contact-schema'
import type { Locale } from '@/i18n/routing'
import { services } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const inputClass =
    'w-full rounded-lg border border-ink-900/15 bg-white px-4 py-3.5 text-[0.95rem] text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-brand focus:ring-4 focus:ring-brand/10'

export function ContactForm({ locale }: { locale: Locale }) {
    // Localize Zod's built-in validation messages to the active site language.
    z.config(locale === 'en' ? z.locales.en() : z.locales.tr())

    const t = useTranslations('contact')
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting, isSubmitSuccessful },
    } = useForm<ContactInput>({
        resolver: zodResolver(contactSchema),
        defaultValues: { website: '', budget: '' },
    })

    const onSubmit = async (values: ContactInput) => {
        const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(values),
        })
        if (!res.ok) throw new Error('request_failed')
        reset()
    }

    if (isSubmitSuccessful) {
        return (
            <div className="border-brand/40 flex flex-col items-center justify-center rounded-2xl border bg-white p-10 text-center shadow-xl shadow-ink-900/10 md:rounded-[28px]">
                <CheckCircle2 className="text-brand-gold size-12" />
                <p className="text-ink-900 mt-4 text-lg font-semibold">{t('success')}</p>
            </div>
        )
    }

    return (
        <div className="rounded-2xl bg-white p-6 shadow-xl shadow-ink-900/10 md:rounded-[28px] md:p-10">
            <div className="mb-8 text-center md:mb-10">
                <h2 className="text-ink-900 flex items-center justify-center gap-2.5 text-xl font-extrabold md:text-2xl">
                    <FileText className="text-brand-gold size-6" />
                    {t('formTitle')}
                </h2>
                <p className="text-ink-600 mx-auto mt-2 max-w-md text-sm">{t('formSubtitle')}</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 sm:grid-cols-2">
                <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    {...register('website')}
                />

                <Field label={t('formName')} error={errors.name}>
                    <input className={inputClass} {...register('name')} />
                </Field>
                <Field label={t('formEmail')} error={errors.email}>
                    <input type="email" className={inputClass} {...register('email')} />
                </Field>
                <Field label={t('formPhone')} error={errors.phone}>
                    <input type="tel" className={inputClass} {...register('phone')} />
                </Field>
                <Field label={t('formService')} error={errors.service}>
                    <select
                        className={cn(inputClass, 'appearance-none')}
                        defaultValue=""
                        {...register('service')}
                    >
                        <option value="" disabled>
                            {t('formSelect')}
                        </option>
                        {services.map((s) => (
                            <option key={s.slug} value={s.title[locale]}>
                                {s.title[locale]}
                            </option>
                        ))}
                    </select>
                </Field>
                <Field label={t('formMessage')} error={errors.message} className="sm:col-span-2">
                    <textarea
                        rows={4}
                        className={cn(inputClass, 'resize-y')}
                        {...register('message')}
                    />
                </Field>
                <Field label={t('formBudget')} className="sm:col-span-2">
                    <input
                        className={inputClass}
                        placeholder={locale === 'tr' ? 'Örn: 20.000 TL' : 'e.g. $2,000'}
                        {...register('budget')}
                    />
                </Field>

                <div className="sm:col-span-2">
                    <span className="text-ink-800 mb-2 block text-sm font-medium">{t('preferenceTitle')}</span>
                    <div className="grid gap-3 sm:grid-cols-2">
                        <label className="border-ink-900/15 flex cursor-pointer items-center gap-2.5 rounded-lg border p-3 text-sm text-ink-900 has-checked:border-brand">
                            <input type="radio" value="phone" className="accent-brand" {...register('preference')} />
                            {t('preferencePhone')}
                        </label>
                        <label className="border-ink-900/15 flex cursor-pointer items-center gap-2.5 rounded-lg border p-3 text-sm text-ink-900 has-checked:border-brand">
                            <input type="radio" value="email" className="accent-brand" {...register('preference')} />
                            {t('preferenceEmail')}
                        </label>
                    </div>
                </div>

                <div className="sm:col-span-2">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-brand hover:bg-brand-600 text-ink-900 inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold tracking-wide uppercase transition-colors disabled:opacity-60"
                    >
                        {isSubmitting ? t('sending') : t('submit')}
                        {!isSubmitting && <Send className="size-4" />}
                    </button>
                    <p className="text-ink-400 mt-3 text-center text-xs">{t('privacyNote')}</p>
                </div>
            </form>
        </div>
    )
}

function Field({
    label,
    error,
    className,
    children,
}: {
    label: string
    error?: { message?: string }
    className?: string
    children: React.ReactNode
}) {
    return (
        <label className={cn('flex flex-col gap-2', className)}>
            <span className="text-ink-800 text-sm font-medium">{label}</span>
            {children}
            {error && (
                <span className="text-xs text-red-600">{error.message ?? 'Zorunlu alan'}</span>
            )}
        </label>
    )
}
