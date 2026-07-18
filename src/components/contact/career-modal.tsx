'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { FaIcon } from '@/components/ui/fa-icon'
import type { Locale } from '@/i18n/routing'
import { CareerForm } from './career-form'

const copy = {
    tr: {
        title: 'İnsan Kaynakları',
        intro: 'ACW İstanbul ailesine katılmak için formu eksiksiz doldurarak ve CV’nizi de ekleyerek başvuru yapabilirsiniz.',
        close: 'Kapat',
    },
    en: {
        title: 'Careers',
        intro: 'To join the ACW İstanbul family, fill in the form completely and attach your CV to apply.',
        close: 'Close',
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
            const trigger = (e.target as HTMLElement)?.closest?.('[data-modal="insan-kaynaklari"]')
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
                    className="fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto bg-black/70 p-4 py-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={(e) => e.target === e.currentTarget && close()}
                >
                    <motion.div
                        className="relative w-full max-w-2xl rounded-[20px] bg-white p-6 md:p-10"
                        initial={{ scale: 0.95, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.95, y: 20 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="mb-4 flex items-start justify-between gap-4">
                            <h2 className="text-2xl font-extrabold text-[#444]">{t.title}</h2>
                            <button
                                type="button"
                                onClick={close}
                                aria-label={t.close}
                                className="text-ink-500 hover:text-ink-900 -mt-1 shrink-0 transition-colors"
                            >
                                <FaIcon icon={faXmark} className="size-6" />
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
