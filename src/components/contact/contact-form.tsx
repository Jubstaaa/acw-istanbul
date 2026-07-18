'use client'

import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { faCircleCheck, faFileInvoice, faLock, faPaperPlane } from '@fortawesome/free-solid-svg-icons'
import { contactSchema, type ContactInput } from '@/lib/contact-schema'
import type { Locale } from '@/i18n/routing'
import { cn } from '@/lib/utils'
import { FaIcon } from '@/components/ui/fa-icon'

// Legacy .form-input — 14px padding, #ddd border, 10px radius, 15px text;
// focus turns the border yellow with a soft 3px yellow ring.
const inputClass =
    'w-full rounded-[10px] border border-[#ddd] bg-white p-[14px] text-[15px] text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-[#feec00] focus:ring-[3px] focus:ring-[rgba(254,236,0,0.1)]'

// Legacy service <select> options (form#acwforum2) — submitted verbatim.
const serviceOptions: { tr: string; en: string }[] = [
    { tr: '360° Dijital Pazarlama', en: '360° Digital Marketing' },
    { tr: 'Sosyal Medya Yönetimi', en: 'Social Media Management' },
    { tr: 'İçerik ve SEO', en: 'Content & SEO' },
    { tr: 'Web Tasarım & Yazılım', en: 'Web Design & Development' },
    { tr: 'Grafik Tasarım', en: 'Graphic Design' },
    { tr: 'Tanıtım & Reklam Filmi', en: 'Promotional Film' },
    { tr: 'Reklam Fotoğrafçılığı', en: 'Advertising Photography' },
    { tr: 'PR & Organizasyon', en: 'PR & Events' },
]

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
                <FaIcon icon={faCircleCheck} className="text-brand-gold size-12" />
                <p className="text-ink-900 mt-4 text-lg font-semibold">{t('success')}</p>
            </div>
        )
    }

    return (
        <div className="rounded-2xl bg-white p-6 shadow-[0_30px_60px_rgba(0,0,0,0.4)] md:rounded-[30px] md:p-[50px]">
            <div className="mb-8 text-center md:mb-10">
                <h2 className="text-ink-900 flex items-center justify-center gap-2.5 text-xl font-extrabold md:text-[28px]">
                    <FaIcon icon={faFileInvoice} className="size-6 md:size-7" />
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
                    <input className={inputClass} placeholder={t('phName')} {...register('name')} />
                </Field>
                <Field label={t('formEmail')} error={errors.email}>
                    <input type="email" className={inputClass} placeholder={t('phEmail')} {...register('email')} />
                </Field>
                <Field label={t('formPhone')} error={errors.phone}>
                    <input type="tel" className={inputClass} placeholder={t('phPhone')} {...register('phone')} />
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
                        {serviceOptions.map((s) => (
                            <option key={s.tr} value={s[locale]}>
                                {s[locale]}
                            </option>
                        ))}
                    </select>
                </Field>
                <Field label={t('formMessage')} error={errors.message} className="sm:col-span-2">
                    <textarea
                        rows={4}
                        className={cn(inputClass, 'resize-y')}
                        placeholder={t('phMessage')}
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
                    <div className="grid gap-[15px] sm:grid-cols-2">
                        <label className="border-ink-900/15 flex cursor-pointer items-center gap-2.5 rounded-[10px] border p-3 text-sm text-ink-900 has-checked:border-brand">
                            <input type="radio" value="phone" className="accent-brand" {...register('preference')} />
                            {t('preferencePhone')}
                        </label>
                        <label className="border-ink-900/15 flex cursor-pointer items-center gap-2.5 rounded-[10px] border p-3 text-sm text-ink-900 has-checked:border-brand">
                            <input type="radio" value="email" className="accent-brand" {...register('preference')} />
                            {t('preferenceEmail')}
                        </label>
                    </div>
                </div>

                <div className="sm:col-span-2">
                    {/* Legacy .btn-submit — plane icon before the text, 16px font,
                        12px radius, hover lifts 3px on #e5d500. */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-brand text-ink-900 inline-flex w-full items-center justify-center gap-2.5 rounded-[12px] p-4 text-base font-bold tracking-wide uppercase transition-all hover:-translate-y-[3px] hover:bg-[#e5d500] disabled:opacity-60"
                    >
                        {!isSubmitting && <FaIcon icon={faPaperPlane} className="size-4" />}
                        {isSubmitting ? t('sending') : t('submit')}
                    </button>
                    <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-[#999] italic">
                        <FaIcon icon={faLock} className="size-3" />
                        {t('privacyNote')}
                    </p>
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
