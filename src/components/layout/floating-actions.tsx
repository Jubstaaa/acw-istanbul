'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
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
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.6 }}
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        aria-label="Yukarı çık"
                        // Scroll-to-top only shows once scrolled (hero welcome-nav gone), so it
                        // sits at the very bottom of the right rail, in the SAME 60px-wide column
                        // as the WhatsApp button (w-[60px] + place-items-center centers the 40px
                        // arrow on WhatsApp's axis).
                        className="fixed right-5 bottom-3 z-[1111] flex justify-center items-center w-[60px]"
                    >
                        <Image
                            src="/assets/images/arrow3.png"
                            alt=""
                            width={40}
                            height={53}
                            className="h-auto w-10 drop-shadow-[0_2px_5px_rgba(0,0,0,0.3)]"
                        />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Legacy #acw-btn-teklif — fixed yellow pill, bottom-left on every
                page, opens the site-wide quote modal on click. The plane glyph is
                the old site's exact inline SVG (its FA 6.x paper-plane differs from
                our FA 7 build), so it matches pixel-for-pixel. */}
            <button
                type="button"
                data-modal="teklif-al"
                className="animate-breathet fixed bottom-20 left-5 z-[1111] flex h-[50px] w-[110px] items-center justify-center rounded-[100px] bg-[#ffe900] text-[13px] leading-4 font-bold text-[#101417] shadow-[0_4px_14px_rgba(0,0,0,0.3)] transition-transform hover:scale-105"
            >
                <svg
                    viewBox="0 0 512 512"
                    className="animate-beat size-9 shrink-0"
                    fill="currentColor"
                    aria-hidden="true"
                >
                    <path d="M440 64L24 216c-37 14-35 68 3 78l111 29 29 111c10 38 64 40 78 3L448 72c8-20-12-40-32-32zM232 280l-56 56 16 64 40-120z" />
                </svg>
                <span>
                    {locale === 'en' ? (
                        <>
                            Get a<br />Quote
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
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="animate-breathe fixed right-5 bottom-[148px] z-[1111] grid size-[60px] place-items-center rounded-full bg-[#25d366] shadow-[0_2px_5px_rgba(0,0,0,0.3)]"
            >
                <FontAwesomeIcon
                    icon={faWhatsapp}
                    className="animate-beat size-6! text-white"
                    aria-hidden="true"
                />
            </a>
        </>
    )
}
