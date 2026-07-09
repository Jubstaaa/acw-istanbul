'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface FaqItem {
    q: string
    a: string
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
    const [open, setOpen] = useState<number | null>(0)

    return (
        <div className="divide-ink-900/10 border-ink-900/10 divide-y border-y">
            {items.map((item, i) => {
                const isOpen = open === i
                return (
                    <div key={i}>
                        <button
                            onClick={() => setOpen(isOpen ? null : i)}
                            className="flex w-full items-center justify-between gap-6 py-6 text-left"
                        >
                            <span className="text-ink-900 text-lg font-semibold">{item.q}</span>
                            <span
                                className={cn(
                                    'border-ink-900/15 grid size-8 shrink-0 place-items-center rounded-full border transition-all',
                                    isOpen && 'border-brand bg-brand rotate-45'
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
                                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                    className="overflow-hidden"
                                >
                                    <p className="text-ink-600 pr-14 pb-6 leading-relaxed">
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
}
