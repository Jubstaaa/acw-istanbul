'use client'

import { useEffect, useState } from 'react'

import Image from 'next/image'

import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocale } from 'next-intl'

import { trackMetaEvent } from '@/lib/tracking'

interface FloatingActionsProps {
    waNumber: string
}

export function FloatingActions({ waNumber }: FloatingActionsProps) {
    const locale = useLocale()
    const [showTop, setShowTop] = useState(false)

    useEffect(() => {
        const onScroll = () => setShowTop(window.scrollY > 300)

        onScroll()

        window.addEventListener('scroll', onScroll, { passive: true })

        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const handleWhatsAppClick = () => {
        trackMetaEvent('Contact')
    }

    const handleQuoteClick = () => {
        trackMetaEvent('Lead')
    }

    return (
        <>
            <AnimatePresence>
                {showTop && (
                    <motion.button
                        animate={{ opacity: 1, scale: 1 }}
                        aria-label="Yukarı çık"
                        className="fixed right-5 bottom-3 z-[1111] flex w-[60px] items-center justify-center"
                        exit={{ opacity: 0, scale: 0.6 }}
                        initial={{ opacity: 0, scale: 0.6 }}
                        onClick={() =>
                            window.scrollTo({
                                behavior: 'smooth',
                                top: 0,
                            })
                        }>
                        <Image
                            alt=""
                            className="h-auto w-10 drop-shadow-[0_2px_5px_rgba(0,0,0,0.3)]"
                            height={53}
                            src="https://acw.fra1.cdn.digitaloceanspaces.com/static/assets/images/arrow3.webp"
                            width={40}
                        />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* TEKLİF AL */}
            <button
                className="animate-breathet bg-brand text-ink-900 fixed bottom-[35px] left-5 z-[1111] flex h-[50px] w-[110px] items-center justify-center rounded-[100px] text-[13px] leading-4 font-bold shadow-[0_4px_14px_rgba(0,0,0,0.3)] transition-transform hover:scale-105 md:bottom-20"
                data-modal="teklif-al"
                type="button"
                onClick={handleQuoteClick}>
                <svg
                    aria-hidden="true"
                    className="animate-beat size-9 shrink-0"
                    fill="currentColor"
                    viewBox="0 0 512 512">
                    <path d="M440 64L24 216c-37 14-35 68 3 78l111 29 29 111c10 38 64 40 78 3L448 72c8-20-12-40-32-32zM232 280l-56 56 16 64 40-120z" />
                </svg>

                <span>
                    {locale === 'en' ? (
                        <>
                            Get a
                            <br />
                            Quote
                        </>
                    ) : (
                        <>
                            Hemen
                            <br />
                            Teklif Al
                        </>
                    )}
                </span>
            </button>

            {/* WHATSAPP */}
            {waNumber && (
                <a
                    aria-label="WhatsApp"
                    className="animate-breathe fixed right-5 bottom-20 z-[1111] grid size-[60px] place-items-center rounded-full bg-[#25d366] shadow-[0_2px_5px_rgba(0,0,0,0.3)]"
                    href={`https://wa.me/${waNumber}`}
                    rel="noopener noreferrer"
                    target="_blank"
                    onClick={handleWhatsAppClick}>
                    <FontAwesomeIcon
                        aria-hidden="true"
                        className="animate-beat size-6! text-white"
                        icon={faWhatsapp}
                    />
                </a>
            )}
        </>
    )
}
