'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import type { Locale } from '@/i18n/routing'
import { findNav, moreNav } from '@/lib/site-config'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/ui/reveal'
import { PanelBrand } from '@/components/ui/panel-brand'

export interface FaqItem {
    q: string
    a: string
}

const SUBTITLE = {
    tr: 'Sıkça Sorulan Sorular',
    en: 'Frequently Asked Questions',
}

interface FaqAccordionProps {
    items: FaqItem[]
    locale?: Locale
    variant?: 'light' | 'panel' | 'standalone'
}

const INTRO = {
    tr: 'ACW İstanbul olarak, markanızın dijital yolculuğunda merak ettiğiniz tüm detayları ve iş süreçlerimize dair en çok sorulan soruları sizler için bir araya getirdik. Projelerinize değer katacak çözümlerimiz hakkında daha fazla bilgi edinin.',
    en: 'As ACW İstanbul, we brought together the details you’re curious about on your brand’s digital journey and the questions we’re asked most about how we work. Learn more about the solutions that add value to your projects.',
}

export function FaqAccordion({ items, locale, variant = 'light' }: FaqAccordionProps) {
    // Legacy markup renders every accordion item collapsed (aria-expanded="false")
    // on both the homepage #sss section and the standalone FAQ page.
    const [open, setOpen] = useState<number | null>(null)
    const dark = variant === 'panel'

    if (variant === 'standalone') {
        return (
            <section className="panel bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] bg-fixed bg-center bg-black py-16 text-white md:py-[80px]">
                <div className="bg-ink-950/85 pointer-events-none absolute inset-0" />
                <div className="relative mx-auto w-full max-w-[1320px] px-4 md:px-3">
                    {/* Legacy .acw-title-box — 10px yellow bar, 25px inset, 55px/900 title. */}
                    <Reveal className="border-brand mb-10 border-l-4 pl-5 md:mb-[50px] md:border-l-[10px] md:pl-[25px]">
                        <h2 className="text-brand font-display text-2xl font-black tracking-[-1px] uppercase md:text-[55px] md:leading-[1.1]">
                            {findNav(moreNav, '/sikca-sorulan-sorular').label[locale ?? 'tr']}
                        </h2>
                        <p className="mt-2.5 text-base leading-6 text-white/70">{INTRO[locale ?? 'tr']}</p>
                    </Reveal>

                    <div className="flex flex-col gap-4">
                        {items.map((item, i) => {
                            const isOpen = open === i
                            return (
                                <Reveal key={i} delay={(i % 6) * 0.04} y={12}>
                                    <div
                                        className={cn(
                                            'rounded-[20px] border bg-white/[0.03] backdrop-blur-xl transition-colors duration-300',
                                            isOpen
                                                ? 'border-brand bg-white/[0.07] shadow-2xl'
                                                : 'border-white/10 hover:border-brand/40 hover:bg-white/5'
                                        )}
                                    >
                                        <button
                                            onClick={() => setOpen(isOpen ? null : i)}
                                            aria-expanded={isOpen}
                                            className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left md:px-8"
                                        >
                                            <span
                                                className={cn(
                                                    'text-base font-bold transition-colors md:text-lg',
                                                    isOpen ? 'text-brand' : 'text-white'
                                                )}
                                            >
                                                {item.q}
                                            </span>
                                            <span className="text-brand shrink-0">
                                                {isOpen ? <Minus className="size-5" /> : <Plus className="size-5" />}
                                            </span>
                                        </button>
                                        <AnimatePresence initial={false}>
                                            {isOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                                                    className="overflow-hidden"
                                                >
                                                    <p className="px-6 pb-6 text-[15px] leading-relaxed text-white/80 md:px-8 md:text-base">
                                                        {item.a}
                                                    </p>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </Reveal>
                            )
                        })}
                    </div>
                </div>
            </section>
        )
    }

    const list = dark ? (
        // Legacy #sss .accordion — rows split by a 1px #e5e5e5 rule, a round outline
        // +/- icon whose vertical bar collapses to a minus when open, and the open
        // row (button + icon) turns brand-yellow. Only one row open at a time.
        <div className="text-[#868f98]">
            {items.map((item, i) => {
                const isOpen = open === i
                return (
                    <div key={i} className="border-b border-[#e5e5e5]/60">
                        <button
                            onClick={() => setOpen(isOpen ? null : i)}
                            aria-expanded={isOpen}
                            className={cn(
                                'group relative block w-full py-[1em] pr-10 text-left text-[1.15rem] font-normal transition-colors',
                                isOpen ? 'text-brand' : 'text-[#868f98] hover:text-brand'
                            )}
                        >
                            {item.q}
                            <span
                                className={cn(
                                    'absolute top-[18px] right-0 grid size-5 place-items-center rounded-full border transition-colors',
                                    isOpen ? 'border-brand text-brand' : 'border-current group-hover:border-brand'
                                )}
                            >
                                <span className="relative block size-[10px]">
                                    <span className="absolute top-1/2 left-0 h-[2px] w-full -translate-y-1/2 bg-current" />
                                    <span
                                        className={cn(
                                            'absolute top-0 left-1/2 h-full w-[2px] -translate-x-1/2 bg-current transition-transform duration-200',
                                            isOpen && 'scale-y-0'
                                        )}
                                    />
                                </span>
                            </span>
                        </button>
                        <AnimatePresence initial={false}>
                            {isOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2, ease: 'linear' }}
                                    className="overflow-hidden"
                                >
                                    <p className="pb-[2em] text-base font-light text-white">{item.a}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )
            })}
        </div>
    ) : (
        <div className="divide-ink-900/10 border-ink-900/10 divide-y border-y">
            {items.map((item, i) => {
                const isOpen = open === i
                return (
                    <div key={i}>
                        <button
                            onClick={() => setOpen(isOpen ? null : i)}
                            aria-expanded={isOpen}
                            className="group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors"
                        >
                            <span className="text-ink-900 text-lg font-semibold">{item.q}</span>
                            <span
                                className={cn(
                                    'border-ink-900/15 grid size-8 shrink-0 place-items-center rounded-full border transition-colors',
                                    isOpen && 'border-brand bg-brand rotate-45 text-brand-foreground'
                                )}
                            >
                                <Plus className="size-4" />
                            </span>
                        </button>
                        <AnimatePresence initial={false}>
                            {isOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                                    className="overflow-hidden"
                                >
                                    <p className="text-ink-600 pr-14 pb-6 text-sm leading-relaxed">{item.a}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )
            })}
        </div>
    )

    if (!dark) return list

    const title = findNav(moreNav, '/sikca-sorulan-sorular').label[locale ?? 'tr']

    return (
        <section
            id="sss"
            // bg-fixed: the background is sized to the viewport, not the section, so
            // opening accordions (which grows the section) no longer zooms/scales the
            // image — it just reveals more of the same fixed backdrop.
            className="relative bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] bg-black bg-cover bg-fixed bg-left bg-no-repeat py-16 text-white md:py-24"
        >
            <PanelBrand />
            <div className="relative z-10 w-auto max-w-[calc(100vw-2rem)] px-4 md:w-[min(950px,calc(100vw-7rem))] md:max-w-none md:px-0 md:pt-[200px] md:ml-[clamp(1rem,10.5vw,150px)]">
                <Reveal>
                    <h2 className="divider-line w-full pb-0 text-[24px] leading-[30px] text-brand uppercase md:pl-[100px] md:text-[32px]">
                        {title}
                    </h2>
                    <p className="mt-4 text-[15px] leading-[24px] text-white md:pl-[100px] md:text-[23px]">
                        {SUBTITLE[locale ?? 'tr']}
                    </p>
                </Reveal>

                <div className="mt-8 md:pl-[100px]">{list}</div>
            </div>
        </section>
    )
}
