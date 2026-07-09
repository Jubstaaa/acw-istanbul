'use client'

import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'

const ease = [0.16, 1, 0.3, 1] as const

export function Hero() {
    const t = useTranslations('home')
    const tn = useTranslations('nav')

    return (
        <section className="bg-ink-950 relative overflow-hidden text-white">
            <video
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                poster="/media/video/istanbul-reklam-ajanslari.webp"
            >
                <source src="/media/video/istanbul.mp4" type="video/mp4" />
            </video>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40" />
            <div className="bg-brand/15 pointer-events-none absolute -top-40 -right-40 size-[42rem] rounded-full blur-[120px]" />
            <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:64px_64px] opacity-[0.04]" />

            <div className="container-x relative py-24 md:py-36">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease }}
                    className="text-brand inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] uppercase"
                >
                    <span className="bg-brand size-1.5 rounded-full" />
                    {t('heroKicker')}
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.05, ease }}
                    className="text-hero font-display mt-6 max-w-4xl font-bold"
                >
                    {t('heroTitle')}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15, ease }}
                    className="text-ink-200 mt-7 max-w-xl text-lg leading-relaxed"
                >
                    {t('heroSubtitle')}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.25, ease }}
                    className="mt-10 flex flex-wrap items-center gap-4"
                >
                    <Link href="/iletisim">
                        <Button size="lg" variant="primary" className="group">
                            {tn('getQuote')}
                            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </Link>
                    <Link href="/neler-yapiyoruz">
                        <Button
                            size="lg"
                            variant="onDark"
                            className="group hover:!text-ink-900 !bg-transparent !text-white ring-1 ring-white/20 ring-inset hover:!bg-white"
                        >
                            {tn('whatWeDo')}
                            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Button>
                    </Link>
                </motion.div>
            </div>
        </section>
    )
}
