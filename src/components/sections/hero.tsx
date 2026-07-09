'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import type { Locale } from '@/i18n/routing'
import { heroQuotes, heroTitle } from '@/lib/site-config'

const POSTER = '/media/video/istanbul-reklam-ajanslari.webp'

export function Hero({ locale }: { locale: Locale }) {
    const [i, setI] = useState(0)
    const [showVideo, setShowVideo] = useState(false)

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
        <section className="bg-ink-950 relative -mt-18 flex min-h-dvh items-center overflow-hidden text-white">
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
            <div className="from-ink-950/85 via-ink-950/70 to-ink-950/95 pointer-events-none absolute inset-0 bg-gradient-to-b" />

            <div className="container-x relative z-10 pt-20">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display max-w-3xl text-2xl leading-[1.15] font-bold tracking-tight uppercase sm:text-3xl md:text-4xl"
                >
                    {brand}
                    <span className="text-brand">♥</span>
                    {rest}
                </motion.h1>

                <div className="mt-12 h-28 max-w-2xl">
                    <AnimatePresence mode="wait">
                        <motion.blockquote
                            key={i}
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -14 }}
                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <p className="font-display text-3xl leading-tight font-medium text-white italic md:text-5xl">
                                “{quote.text[locale]}”
                            </p>
                            <footer className="text-brand mt-4 text-sm font-semibold tracking-[0.2em] uppercase">
                                — {quote.author[locale]}
                            </footer>
                        </motion.blockquote>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    )
}
