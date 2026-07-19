'use client'

import { useEffect, useState } from 'react'

import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { AnimatePresence, motion } from 'framer-motion'

import { FaIcon } from '@/components/ui/fa-icon'
import type { Locale } from '@/i18n/routing'

import { ContactForm } from './contact-form'

const copy = {
    en: { close: 'Close', title: 'Get a Quote' },
    tr: { close: 'Kapat', title: 'Teklif Alın' },
}

// Legacy "Teklif Al" was a site-wide quote popup opened by a plain JS onclick —
// not a page hop, no URL change. This modal reproduces it: a click on any Teklif
// Al trigger opens it and it closes locally. The URL is never touched.
export function QuoteModal({ locale }: { locale: Locale }) {
    const [open, setOpen] = useState(false)
    const t = copy[locale] ?? copy.tr

    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const trigger = (e.target as HTMLElement)?.closest?.(
                '[data-modal="teklif-al"]'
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
                        className="relative w-full max-w-2xl"
                        exit={{ scale: 0.95, y: 20 }}
                        initial={{ scale: 0.95, y: 20 }}
                        transition={{
                            duration: 0.25,
                            ease: [0.16, 1, 0.3, 1],
                        }}>
                        <button
                            aria-label={t.close}
                            className="absolute -top-9 right-0 z-10 text-white/80 transition-colors hover:text-white"
                            type="button"
                            onClick={close}>
                            <FaIcon className="size-7" icon={faXmark} />
                        </button>
                        <ContactForm locale={locale} />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
