'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { faCircleCheck, faPaperclip, faPaperPlane } from '@fortawesome/free-solid-svg-icons'
import type { Locale } from '@/i18n/routing'
import { hrPositions } from '@/lib/site-config'
import { makeCareerSchema, type CareerInput } from '@/lib/career-schema'
import { cn } from '@/lib/utils'
import { FaIcon } from '@/components/ui/fa-icon'

const inputClass =
    'w-full rounded-lg border border-ink-900/15 bg-white px-4 py-3.5 text-[0.95rem] text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-brand focus:ring-4 focus:ring-brand/10'

const t = {
    name: { tr: 'Adınız Soyadınız', en: 'Full Name' },
    phone: { tr: 'Telefon Numaranız', en: 'Phone' },
    email: { tr: 'E-Posta Adresiniz', en: 'Email' },
    position: { tr: 'Başvurmak İstediğiniz Pozisyon', en: 'Position' },
    select: { tr: 'Seçiniz...', en: 'Select...' },
    cv: { tr: 'CV dosyası (Word, PDF, Odt)', en: 'CV file (Word, PDF, Odt)' },
    choose: { tr: 'Dosya Seç', en: 'Choose File' },
    noFile: { tr: 'Dosya seçilmedi', en: 'No file chosen' },
    submit: { tr: 'Gönder', en: 'Send' },
    sending: { tr: 'Gönderiliyor...', en: 'Sending...' },
    success: {
        tr: 'Başvurunuz alındı. İlginiz için teşekkür ederiz.',
        en: 'Your application has been received. Thank you.',
    },
    error: { tr: 'Bir hata oluştu. Lütfen tekrar deneyin.', en: 'Something went wrong. Please try again.' },
}

export function CareerForm({ locale }: { locale: Locale }) {
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting, isSubmitSuccessful },
    } = useForm<CareerInput>({ resolver: zodResolver(makeCareerSchema(locale)) })

    const [fileName, setFileName] = useState('')
    const cvReg = register('cv')

    const onSubmit = async (values: CareerInput) => {
        const fd = new FormData()
        fd.append('ad', values.ad)
        fd.append('telefon', values.telefon)
        fd.append('email', values.email)
        fd.append('pozisyon', values.pozisyon)
        if (values.cv?.[0]) fd.append('cv', values.cv[0])
        const res = await fetch('/api/careers', { method: 'POST', body: fd })
        if (!res.ok) setError('root', { message: t.error[locale] })
    }

    if (isSubmitSuccessful && !errors.root) {
        return (
            <div className="border-brand/40 flex flex-col items-center justify-center rounded-2xl border bg-white p-10 text-center shadow-xl shadow-ink-900/10 md:rounded-[28px]">
                <FaIcon icon={faCircleCheck} className="text-brand-gold size-12" />
                <p className="text-ink-900 mt-4 text-lg font-semibold">{t.success[locale]}</p>
            </div>
        )
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid gap-5 rounded-2xl bg-white p-6 shadow-xl shadow-ink-900/10 sm:grid-cols-2 md:rounded-[28px] md:p-10"
        >
            <Field label={t.name[locale]} error={errors.ad}>
                <input className={inputClass} {...register('ad')} />
            </Field>
            <Field label={t.phone[locale]} error={errors.telefon}>
                <input type="tel" className={inputClass} {...register('telefon')} />
            </Field>
            <Field label={t.email[locale]} error={errors.email}>
                <input type="email" className={inputClass} {...register('email')} />
            </Field>
            <Field label={t.position[locale]} error={errors.pozisyon}>
                <select className={cn(inputClass, 'appearance-none')} defaultValue="" {...register('pozisyon')}>
                    <option value="" disabled>
                        {t.select[locale]}
                    </option>
                    {hrPositions.map((p) => (
                        <option key={p.value} value={p.value}>
                            {p.label[locale]}
                        </option>
                    ))}
                </select>
            </Field>

            <Field label={t.cv[locale]} error={errors.cv} className="sm:col-span-2">
                <label className="border-ink-900/15 flex cursor-pointer items-center gap-3 rounded-lg border bg-white p-2 pr-4">
                    <span className="bg-ink-900 hover:bg-ink-800 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors">
                        <FaIcon icon={faPaperclip} className="size-4" />
                        {t.choose[locale]}
                    </span>
                    <span className={cn('truncate text-sm', fileName ? 'text-ink-900' : 'text-ink-400')}>
                        {fileName || t.noFile[locale]}
                    </span>
                    <input
                        type="file"
                        accept=".pdf,.doc,.docx,.odt"
                        className="sr-only"
                        {...cvReg}
                        onChange={(e) => {
                            cvReg.onChange(e)
                            setFileName(e.target.files?.[0]?.name ?? '')
                        }}
                    />
                </label>
            </Field>

            <div className="sm:col-span-2">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-ink-900 hover:bg-ink-800 inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold tracking-wide uppercase text-white transition-colors disabled:opacity-60"
                >
                    {isSubmitting ? t.sending[locale] : t.submit[locale]}
                    {!isSubmitting && <FaIcon icon={faPaperPlane} className="size-4" />}
                </button>
                {errors.root && <p className="mt-3 text-center text-sm text-red-600">{errors.root.message}</p>}
            </div>
        </form>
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
            {error && <span className="text-xs text-red-600">{error.message}</span>}
        </label>
    )
}
