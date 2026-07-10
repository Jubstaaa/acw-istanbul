'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { siteConfig } from '@/lib/site-config'

const waNumber = siteConfig.contact.phones[1].replace(/[^0-9]/g, '')

export function FloatingActions() {
    const [showTop, setShowTop] = useState(false)

    useEffect(() => {
        const onScroll = () => setShowTop(window.scrollY > 600)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <div className="fixed bottom-5 left-5 z-40 flex flex-col items-center gap-3">
            <AnimatePresence>
                {showTop && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.6 }}
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        aria-label="Yukarı çık"
                        className="bg-ink-900 hover:bg-ink-800 grid size-11 place-items-center rounded-full text-white shadow-lg transition-colors"
                    >
                        <ArrowUp className="size-5" />
                    </motion.button>
                )}
            </AnimatePresence>

            <a
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
            >
                <FontAwesomeIcon icon={faWhatsapp} className="size-6!" aria-hidden="true" />
            </a>
        </div>
    )
}
