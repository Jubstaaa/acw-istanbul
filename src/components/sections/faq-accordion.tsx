'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import type { Locale } from '@/i18n/routing'
import { findNav, moreNav } from '@/lib/site-config'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/ui/reveal'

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
    variant?: 'light' | 'panel'
}

export function FaqAccordion({ items, locale, variant = 'light' }: FaqAccordionProps) {
    const [open, setOpen] = useState<number | null>(0)
    const dark = variant === 'panel'

    const list = (
        <div className={cn('divide-y', dark ? 'divide-white/10' : 'divide-ink-900/10 border-ink-900/10 border-y')}>
            {items.map((item, i) => {
                const isOpen = open === i
                return (
                    <div key={i}>
                        <button
                            onClick={() => setOpen(isOpen ? null : i)}
                            aria-expanded={isOpen}
                            className={cn(
                                'group flex w-full items-center justify-between gap-6 py-5 text-left transition-colors',
                                dark
                                    ? cn('text-[15px] font-medium md:text-lg', isOpen ? 'text-brand' : 'text-muted hover:text-brand')
                                    : 'py-6'
                            )}
                        >
                            <span className={dark ? undefined : 'text-ink-900 text-lg font-semibold'}>{item.q}</span>
                            <span
                                className={cn(
                                    'grid size-6 shrink-0 place-items-center rounded-full border transition-colors',
                                    dark
                                        ? isOpen
                                            ? 'border-brand text-brand'
                                            : 'border-muted text-muted group-hover:border-brand group-hover:text-brand'
                                        : cn(
                                              'border-ink-900/15 size-8',
                                              isOpen && 'border-brand bg-brand rotate-45 text-brand-foreground'
                                          )
                                )}
                            >
                                {dark ? (
                                    isOpen ? (
                                        <Minus className="size-3" />
                                    ) : (
                                        <Plus className="size-3" />
                                    )
                                ) : (
                                    <Plus className="size-4" />
                                )}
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
                                    <p
                                        className={cn(
                                            'pb-6 text-sm leading-relaxed',
                                            dark ? 'pr-0 text-white/80 md:text-base' : 'text-ink-600 pr-14'
                                        )}
                                    >
                                        {item.a}
                                    </p>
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
            className="bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] bg-black bg-cover bg-left bg-no-repeat py-16 text-white md:py-24"
        >
            <div className="container-x">
                <div className="mx-auto max-w-3xl">
                    <Reveal>
                        <h2 className="divider-line w-full pb-3 text-[24px] font-bold text-brand uppercase md:text-[32px]">
                            {title}
                        </h2>
                        <p className="mt-4 text-[15px] text-white md:text-lg">{SUBTITLE[locale ?? 'tr']}</p>
                    </Reveal>

                    <div className="mt-8">{list}</div>
                </div>
            </div>
        </section>
    )
}
