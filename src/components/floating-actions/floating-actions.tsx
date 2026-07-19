'use client'

import { useEffect, useState } from 'react'

import Image from 'next/image'

import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocale } from 'next-intl'

import { siteConfig } from '@/lib/site-config'

const waNumber = siteConfig.contact.phones[1].replace(/[^0-9]/g, '')

export function FloatingActions() {
    const locale = useLocale()
    const [showTop, setShowTop] = useState(false)

    useEffect(() => {
        const onScroll = () => setShowTop(window.scrollY > 300)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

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
                        // Scroll-to-top only shows once scrolled (hero welcome-nav gone), so it
                        // sits at the very bottom of the right rail, in the SAME 60px-wide column
                        // as the WhatsApp button (w-[60px] + place-items-center centers the 40px
                        // arrow on WhatsApp's axis).
                        onClick={() =>
                            window.scrollTo({ behavior: 'smooth', top: 0 })
                        }>
                        <Image
                            alt=""
                            className="h-auto w-10 drop-shadow-[0_2px_5px_rgba(0,0,0,0.3)]"
                            height={53}
                            src="/assets/images/arrow3.png"
                            width={40}
                        />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Legacy #acw-btn-teklif — fixed yellow pill, bottom-left on every
                page, opens the site-wide quote modal on click. The plane glyph is
                the old site's exact inline SVG (its FA 6.x paper-plane differs from
                our FA 7 build), so it matches pixel-for-pixel. */}
            <button
                className="animate-breathet fixed bottom-20 left-5 z-[1111] flex h-[50px] w-[110px] items-center justify-center rounded-[100px] bg-[#ffe900] text-[13px] leading-4 font-bold text-[#101417] shadow-[0_4px_14px_rgba(0,0,0,0.3)] transition-transform hover:scale-105"
                data-modal="teklif-al"
                type="button">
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
                            Get a<br />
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

            <a
                aria-label="WhatsApp"
                className="animate-breathe fixed right-5 bottom-[148px] z-[1111] grid size-[60px] place-items-center rounded-full bg-[#25d366] shadow-[0_2px_5px_rgba(0,0,0,0.3)]"
                href={`https://wa.me/${waNumber}`}
                rel="noopener noreferrer"
                target="_blank">
                <FontAwesomeIcon
                    aria-hidden="true"
                    className="animate-beat size-6! text-white"
                    icon={faWhatsapp}
                />
            </a>
        </>
    )
}
