'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { heroQuotes, heroTitle, mainNav } from '@/lib/site-config'
import type { NavItem } from '@/lib/site-config'

const POSTER = '/media/video/istanbul-reklam-ajanslari.webp'

const homeLink: NavItem = { href: '/', label: { tr: 'Anasayfa', en: 'Home' } }

function findNav(href: string): NavItem {
    return mainNav.find((item) => item.href === href)!
}

// Exact order from the legacy bottom `nav.welcome` list (ANASAYFA → EKİP →
// BİZ KİMİZ → NELER YAPIYORUZ → REFERANSLAR → İLETİŞİM).
const welcomeLinks: NavItem[] = [
    homeLink,
    findNav('/ekip'),
    findNav('/hakkimizda'),
    findNav('/neler-yapiyoruz'),
    findNav('/referanslar'),
    findNav('/iletisim'),
]

export function Hero({ locale }: { locale: Locale }) {
    const [i, setI] = useState(0)
    const [showVideo, setShowVideo] = useState(false)
    const reduceMotion = useReducedMotion()

    useEffect(() => {
        const id = setInterval(() => setI((v) => (v + 1) % heroQuotes.length), 3800)
        return () => clearInterval(id)
    }, [])

    // Load the background video shortly after first paint so the priority poster
    // image is the LCP element and the video download doesn't compete with it.
    useEffect(() => {
        const id = window.setTimeout(() => setShowVideo(true), 500)
        return () => window.clearTimeout(id)
    }, [])

    const quote = heroQuotes[i]
    const [brand, rest] = heroTitle[locale].split('♥')

    return (
        <section
            id="top"
            className="bg-ink-950 relative -mt-18 flex min-h-dvh flex-col overflow-hidden text-white"
        >
            <Image
                src={POSTER}
                alt=""
                fill
                priority
                fetchPriority="high"
                sizes="100vw"
                className="pointer-events-none object-cover"
            />
            {showVideo && (
                <video
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="none"
                >
                    <source src="/media/video/istanbul.mp4" type="video/mp4" />
                </video>
            )}
            <div className="bg-dots pointer-events-none absolute inset-0" />
            <div className="from-ink-950/70 via-ink-950/30 to-ink-950/80 pointer-events-none absolute inset-0 bg-gradient-to-b" />

            <div className="container-x relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="mx-auto inline-block border-b-0 pb-2 text-[18px] leading-[30px] tracking-[2px] uppercase md:border-b md:border-white md:text-base md:leading-normal"
                >
                    {brand}
                    <span>♥</span>
                    {rest}
                </motion.h1>

                <div className="mt-10 flex min-h-[9rem] max-w-4xl flex-col items-center justify-center md:mt-16 md:min-h-[13rem]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={i}
                            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <p className="text-2xl leading-tight text-white md:text-[64px] md:leading-[64px]">
                                {quote.text[locale]}
                            </p>
                            <span className="text-brand-gold mt-2 block text-[18px] md:text-[32px]">
                                {`"${quote.author[locale]}"`}
                            </span>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            <nav aria-label="ACW İstanbul" className="absolute inset-x-0 bottom-[25px] z-10 hidden md:block">
                <ul className="mx-auto flex w-fit items-center gap-x-5">
                    {welcomeLinks.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className="text-xs text-white/90 uppercase hover:text-white hover:underline"
                            >
                                {item.label[locale]}
                            </Link>
                        </li>
                    ))}
                </ul>
                <hr className="mt-2.5 border-white/60" />
            </nav>
        </section>
    )
}
