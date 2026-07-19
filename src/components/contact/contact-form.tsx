'use client'

import { useForm } from 'react-hook-form'

import {
    faCircleCheck,
    faFileInvoice,
    faLock,
    faPaperPlane,
} from '@fortawesome/free-solid-svg-icons'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { z } from 'zod'

import { FaIcon } from '@/components/ui/fa-icon'
import type { Locale } from '@/i18n/routing'
import { type ContactInput, contactSchema } from '@/lib/contact-schema'
import { cn } from '@/lib/utils'

// Legacy .form-input — 14px padding, #ddd border, 10px radius, 15px text;
// focus turns the border yellow with a soft 3px yellow ring.
const inputClass =
    'w-full rounded-[10px] border border-[#ddd] bg-white p-[14px] text-[15px] text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-[#ffe900] focus:ring-[3px] focus:ring-[rgba(255,233,0,0.1)]'

// Legacy service <select> options (form#acwforum2) — submitted verbatim.
const serviceOptions: { en: string; tr: string }[] = [
    { en: '360° Digital Marketing', tr: '360° Dijital Pazarlama' },
    { en: 'Social Media Management', tr: 'Sosyal Medya Yönetimi' },
    { en: 'Content & SEO', tr: 'İçerik ve SEO' },
    { en: 'Web Design & Development', tr: 'Web Tasarım & Yazılım' },
    { en: 'Graphic Design', tr: 'Grafik Tasarım' },
    { en: 'Promotional Film', tr: 'Tanıtım & Reklam Filmi' },
    { en: 'Advertising Photography', tr: 'Reklam Fotoğrafçılığı' },
    { en: 'PR & Events', tr: 'PR & Organizasyon' },
]

export function ContactForm({ locale }: { locale: Locale }) {
    // Localize Zod's built-in validation messages to the active site language.
    z.config(locale === 'en' ? z.locales.en() : z.locales.tr())

    const t = useTranslations('contact')
    const {
        formState: { errors, isSubmitSuccessful, isSubmitting },
        handleSubmit,
        register,
        reset,
    } = useForm<ContactInput>({
        defaultValues: { budget: '', website: '' },
        resolver: zodResolver(contactSchema),
    })

    const onSubmit = async (values: ContactInput) => {
        const res = await fetch('/api/contact', {
            body: JSON.stringify(values),
            headers: { 'Content-Type': 'application/json' },
            method: 'POST',
        })
        if (!res.ok) throw new Error('request_failed')
        reset()
    }

    if (isSubmitSuccessful) {
        return (
            <div className="border-brand/40 shadow-ink-900/10 flex flex-col items-center justify-center rounded-2xl border bg-white p-10 text-center shadow-xl md:rounded-[28px]">
                <FaIcon
                    className="text-brand-gold size-12"
                    icon={faCircleCheck}
                />
                <p className="text-ink-900 mt-4 text-lg font-semibold">
                    {t('success')}
                </p>
            </div>
        )
    }

    return (
        <div className="rounded-2xl bg-white p-6 shadow-[0_30px_60px_rgba(0,0,0,0.4)] md:rounded-[30px] md:p-[50px]">
            <div className="mb-8 text-center md:mb-10">
                <h2 className="text-ink-900 flex items-center justify-center gap-2.5 text-xl font-extrabold md:text-[28px]">
                    <FaIcon className="size-6 md:size-7" icon={faFileInvoice} />
                    {t('formTitle')}
                </h2>
                <p className="text-ink-600 mx-auto mt-2 max-w-md text-sm">
                    {t('formSubtitle')}
                </p>
            </div>

            <form
                className="grid gap-5 sm:grid-cols-2"
                onSubmit={handleSubmit(onSubmit)}>
                <input
                    autoComplete="off"
                    className="hidden"
                    tabIndex={-1}
                    type="text"
                    {...register('website')}
                />

                <Field error={errors.name} label={t('formName')}>
                    <input
                        className={inputClass}
                        placeholder={t('phName')}
                        {...register('name')}
                    />
                </Field>
                <Field error={errors.email} label={t('formEmail')}>
                    <input
                        className={inputClass}
                        placeholder={t('phEmail')}
                        type="email"
                        {...register('email')}
                    />
                </Field>
                <Field error={errors.phone} label={t('formPhone')}>
                    <input
                        className={inputClass}
                        placeholder={t('phPhone')}
                        type="tel"
                        {...register('phone')}
                    />
                </Field>
                <Field error={errors.service} label={t('formService')}>
                    <select
                        className={cn(inputClass, 'appearance-none')}
                        defaultValue=""
                        {...register('service')}>
                        <option disabled value="">
                            {t('formSelect')}
                        </option>
                        {serviceOptions.map(s => (
                            <option key={s.tr} value={s[locale]}>
                                {s[locale]}
                            </option>
                        ))}
                    </select>
                </Field>
                <Field
                    className="sm:col-span-2"
                    error={errors.message}
                    label={t('formMessage')}>
                    <textarea
                        className={cn(inputClass, 'resize-y')}
                        placeholder={t('phMessage')}
                        rows={4}
                        {...register('message')}
                    />
                </Field>
                <Field className="sm:col-span-2" label={t('formBudget')}>
                    <input
                        className={inputClass}
                        placeholder={
                            locale === 'tr' ? 'Örn: 20.000 TL' : 'e.g. $2,000'
                        }
                        {...register('budget')}
                    />
                </Field>

                <div className="sm:col-span-2">
                    <span className="text-ink-800 mb-2 block text-sm font-medium">
                        {t('preferenceTitle')}
                    </span>
                    <div className="grid gap-[15px] sm:grid-cols-2">
                        <label className="border-ink-900/15 text-ink-900 has-checked:border-brand flex cursor-pointer items-center gap-2.5 rounded-[10px] border p-3 text-sm">
                            <input
                                className="accent-brand"
                                type="radio"
                                value="phone"
                                {...register('preference')}
                            />
                            {t('preferencePhone')}
                        </label>
                        <label className="border-ink-900/15 text-ink-900 has-checked:border-brand flex cursor-pointer items-center gap-2.5 rounded-[10px] border p-3 text-sm">
                            <input
                                className="accent-brand"
                                type="radio"
                                value="email"
                                {...register('preference')}
                            />
                            {t('preferenceEmail')}
                        </label>
                    </div>
                </div>

                <div className="sm:col-span-2">
                    {/* Legacy .btn-submit — plane icon before the text, 16px font,
                        12px radius, hover lifts 3px on #e5d500. */}
                    <button
                        className="bg-brand text-ink-900 inline-flex w-full items-center justify-center gap-2.5 rounded-[12px] p-4 text-base font-bold tracking-wide uppercase transition-all hover:-translate-y-[3px] hover:bg-[#e5d500] disabled:opacity-60"
                        disabled={isSubmitting}
                        type="submit">
                        {!isSubmitting && (
                            <FaIcon className="size-4" icon={faPaperPlane} />
                        )}
                        {isSubmitting ? t('sending') : t('submit')}
                    </button>
                    <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-[#999] italic">
                        <FaIcon className="size-3" icon={faLock} />
                        {t('privacyNote')}
                    </p>
                </div>
            </form>
        </div>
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
                <span className="text-xs text-red-600">
                    {error.message ?? 'Zorunlu alan'}
                </span>
            )}
        </label>
    )
}
