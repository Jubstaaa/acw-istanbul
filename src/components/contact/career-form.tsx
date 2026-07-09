'use client'

import { useState } from 'react'
import { Send, CheckCircle2, Upload } from 'lucide-react'
import type { Locale } from '@/i18n/routing'
import { hrPositions } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const inputClass =
    'w-full rounded-xl border border-ink-900/15 bg-white px-4 py-3 text-[0.95rem] text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-ink-900'

type Status = 'idle' | 'sending' | 'success' | 'error'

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
    const [status, setStatus] = useState<Status>('idle')
    const [fileName, setFileName] = useState('')

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setStatus('sending')
        try {
            const res = await fetch('/api/careers', {
                method: 'POST',
                body: new FormData(e.currentTarget),
            })
            setStatus(res.ok ? 'success' : 'error')
        } catch {
            setStatus('error')
        }
    }

    if (status === 'success') {
        return (
            <div className="border-brand/40 bg-brand/10 flex flex-col items-center justify-center rounded-2xl border p-10 text-center">
                <CheckCircle2 className="text-ink-900 size-12" />
                <p className="text-ink-900 mt-4 text-lg font-semibold">{t.success[locale]}</p>
            </div>
        )
    }

    return (
        <form
            onSubmit={onSubmit}
            className="border-ink-900/10 bg-paper grid gap-4 rounded-2xl border p-6 sm:grid-cols-2 md:p-8"
        >
            <label className="flex flex-col gap-2">
                <span className="text-ink-800 text-sm font-medium">{t.name[locale]}</span>
                <input name="ad" required className={inputClass} />
            </label>
            <label className="flex flex-col gap-2">
                <span className="text-ink-800 text-sm font-medium">{t.phone[locale]}</span>
                <input name="telefon" type="tel" required className={inputClass} />
            </label>
            <label className="flex flex-col gap-2">
                <span className="text-ink-800 text-sm font-medium">{t.email[locale]}</span>
                <input name="email" type="email" required className={inputClass} />
            </label>
            <label className="flex flex-col gap-2">
                <span className="text-ink-800 text-sm font-medium">{t.position[locale]}</span>
                <select name="pozisyon" required defaultValue="" className={cn(inputClass, 'appearance-none')}>
                    <option value="" disabled>
                        {t.select[locale]}
                    </option>
                    {hrPositions.map((p) => (
                        <option key={p} value={p}>
                            {p}
                        </option>
                    ))}
                </select>
            </label>
            <div className="flex flex-col gap-2 sm:col-span-2">
                <span className="text-ink-800 text-sm font-medium">{t.cv[locale]}</span>
                <label className="border-ink-900/15 bg-white flex cursor-pointer items-center gap-3 rounded-xl border p-2 pr-4">
                    <span className="bg-ink-900 hover:bg-ink-800 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors">
                        <Upload className="size-4" />
                        {t.choose[locale]}
                    </span>
                    <span className={cn('truncate text-sm', fileName ? 'text-ink-900' : 'text-ink-400')}>
                        {fileName || t.noFile[locale]}
                    </span>
                    <input
                        name="cv"
                        type="file"
                        required
                        accept=".pdf,.doc,.docx,.odt"
                        onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')}
                        className="sr-only"
                    />
                </label>
            </div>
            <div className="sm:col-span-2">
                <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="bg-ink-900 hover:bg-ink-800 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full font-semibold text-white transition-colors disabled:opacity-60"
                >
                    {status === 'sending' ? t.sending[locale] : t.submit[locale]}
                    {status !== 'sending' && <Send className="size-4" />}
                </button>
                {status === 'error' && (
                    <p className="mt-3 text-center text-sm text-red-600">{t.error[locale]}</p>
                )}
            </div>
        </form>
    )
}
