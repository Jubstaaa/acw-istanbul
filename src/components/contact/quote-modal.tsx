'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { FaIcon } from '@/components/ui/fa-icon'
import type { Locale } from '@/i18n/routing'
import { ContactForm } from './contact-form'

const HASH = '#teklif-al'

const copy = {
    tr: { title: 'Teklif Alın', close: 'Kapat' },
    en: { title: 'Get a Quote', close: 'Close' },
}

// Legacy "Teklif Al" was a site-wide quote popup (not a page hop). This modal
// reproduces it: opens on the #teklif-al hash or a click on any such anchor,
// closes by clearing the hash.
export function QuoteModal({ locale }: { locale: Locale }) {
    const [open, setOpen] = useState(false)
    const t = copy[locale] ?? copy.tr

    useEffect(() => {
        const sync = () => setOpen(window.location.hash === HASH)
        sync()
        window.addEventListener('hashchange', sync)
        const onClick = (e: MouseEvent) => {
            const a = (e.target as HTMLElement)?.closest?.('a[href$="#teklif-al"]')
            if (a) {
                e.preventDefault()
                if (window.location.hash !== HASH) history.pushState(null, '', HASH)
                setOpen(true)
            }
        }
        document.addEventListener('click', onClick)
        return () => {
            window.removeEventListener('hashchange', sync)
            document.removeEventListener('click', onClick)
        }
    }, [])

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : ''
        return () => {
            document.body.style.overflow = ''
        }
    }, [open])

    const close = () => {
        history.pushState(null, '', window.location.pathname + window.location.search)
        setOpen(false)
    }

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
                        className="relative w-full max-w-2xl"
                        initial={{ scale: 0.95, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.95, y: 20 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <button
                            type="button"
                            onClick={close}
                            aria-label={t.close}
                            className="absolute -top-9 right-0 z-10 text-white/80 transition-colors hover:text-white"
                        >
                            <FaIcon icon={faXmark} className="size-7" />
                        </button>
                        <ContactForm locale={locale} />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
