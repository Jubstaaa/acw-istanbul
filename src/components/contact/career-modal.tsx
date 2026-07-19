'use client'

import { useEffect, useState } from 'react'

import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { AnimatePresence, motion } from 'framer-motion'

import { FaIcon } from '@/components/ui/fa-icon'
import type { Locale } from '@/i18n/routing'

import { CareerForm } from './career-form'

const copy = {
    en: {
        close: 'Close',
        intro: 'To join the ACW İstanbul family, fill in the form completely and attach your CV to apply.',
        title: 'Careers',
    },
    tr: {
        close: 'Kapat',
        intro: 'ACW İstanbul ailesine katılmak için formu eksiksiz doldurarak ve CV’nizi de ekleyerek başvuru yapabilirsiniz.',
        title: 'İnsan Kaynakları',
    },
}

// Legacy İnsan Kaynakları was a site-wide popup (old `#login-popup`), opened by a
// plain JS onclick from the menu/footer links — no page, no URL change. This modal
// reproduces that: a click on any İnsan Kaynakları trigger opens it, and it closes
// locally. The URL is never touched (no hash), matching the old site exactly.
export function CareerModal({ locale }: { locale: Locale }) {
    const [open, setOpen] = useState(false)
    const t = copy[locale] ?? copy.tr

    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const trigger = (e.target as HTMLElement)?.closest?.(
                '[data-modal="insan-kaynaklari"]'
            )
            if (trigger) {
                e.preventDefault()
                setOpen(true)
            }
        }
        document.addEventListener('click', onClick)
        return () => document.removeEventListener('click', onClick)
    }, [])

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : ''
        return () => {
            document.body.style.overflow = ''
        }
    }, [open])

    const close = () => setOpen(false)

    useEffect(() => {
        if (!open) return
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open])

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto bg-black/70 p-4 py-10"
                    exit={{ opacity: 0 }}
                    initial={{ opacity: 0 }}
                    onClick={e => e.target === e.currentTarget && close()}>
                    <motion.div
                        animate={{ scale: 1, y: 0 }}
                        className="relative w-full max-w-2xl rounded-[20px] bg-white p-6 md:p-10"
                        exit={{ scale: 0.95, y: 20 }}
                        initial={{ scale: 0.95, y: 20 }}
                        transition={{
                            duration: 0.25,
                            ease: [0.16, 1, 0.3, 1],
                        }}>
                        <div className="mb-4 flex items-start justify-between gap-4">
                            <h2 className="text-2xl font-extrabold text-[#444]">
                                {t.title}
                            </h2>
                            <button
                                aria-label={t.close}
                                className="text-ink-500 hover:text-ink-900 -mt-1 shrink-0 transition-colors"
                                type="button"
                                onClick={close}>
                                <FaIcon className="size-6" icon={faXmark} />
                            </button>
                        </div>
                        <p className="mb-6 text-[#444] md:text-lg">{t.intro}</p>
                        <CareerForm locale={locale} />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
