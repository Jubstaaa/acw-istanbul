'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Link, usePathname } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { mainNav, moreNav, presentationPdf, services } from '@/lib/site-config'
import { cn } from '@/lib/utils'
import { Logo } from './logo'
import { MusicToggle } from './music-toggle'
import { Button } from '@/components/ui/button'

const quoteLabel = { tr: 'Hemen Teklif Al', en: 'Get a Quote' }
const servicesLabel = { tr: 'Hizmetler', en: 'Services' }

export function SiteHeader({ locale }: { locale: Locale }) {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)
    const pathname = usePathname()

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : ''
        return () => {
            document.body.style.overflow = ''
        }
    }, [open])

    const dark = !scrolled
    const navItem = dark
        ? 'text-white/90 hover:bg-white/10'
        : 'text-ink-900 hover:bg-ink-900/5'

    return (
        <header
            className={cn(
                'sticky top-0 z-50 transition-all duration-300',
                scrolled
                    ? 'border-ink-900/10 bg-paper/85 border-b backdrop-blur-lg'
                    : 'border-b border-transparent bg-transparent'
            )}
        >
            <div className="container-x flex h-18 items-center justify-between py-3">
                <Link href="/" aria-label="ACW İstanbul" className="shrink-0">
                    <Logo onDark={dark} />
                </Link>

                <nav className="hidden items-center gap-1 lg:flex">
                    <div className="group relative">
                        <button
                            className={cn(
                                'flex items-center gap-1 rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors',
                                navItem
                            )}
                        >
                            {servicesLabel[locale]}
                            <ChevronDown className="size-4 transition-transform group-hover:rotate-180" />
                        </button>
                        <div className="invisible absolute top-full left-1/2 w-[min(90vw,42rem)] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                            <div className="border-ink-900/10 shadow-ink-900/5 grid grid-cols-2 gap-1 rounded-2xl border bg-white p-3 shadow-xl">
                                {services.map((s) => (
                                    <Link
                                        key={s.slug}
                                        href={`/${s.slug}`}
                                        className="hover:bg-paper-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-ink-900 transition-colors"
                                    >
                                        {s.title[locale]}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    {mainNav.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                'rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors',
                                navItem
                            )}
                        >
                            {item.label[locale]}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <MusicToggle locale={locale} dark={dark} />
                    <div
                        className={cn(
                            'hidden items-center rounded-full border p-0.5 text-xs font-semibold sm:flex',
                            dark ? 'border-white/25' : 'border-ink-900/15'
                        )}
                    >
                        {(['tr', 'en'] as const).map((l) => (
                            <Link
                                key={l}
                                href={pathname}
                                locale={l}
                                replace
                                aria-current={locale === l ? 'true' : undefined}
                                className={cn(
                                    'rounded-full px-2.5 py-1 uppercase transition-colors',
                                    locale === l
                                        ? dark
                                            ? 'bg-white text-ink-900'
                                            : 'bg-ink-900 text-white'
                                        : dark
                                          ? 'text-white/70 hover:text-white'
                                          : 'text-ink-600 hover:text-ink-900'
                                )}
                            >
                                {l}
                            </Link>
                        ))}
                    </div>

                    <Link href="/iletisim" className="hidden sm:block">
                        <Button size="sm">{quoteLabel[locale]}</Button>
                    </Link>

                    <button
                        onClick={() => setOpen(true)}
                        className={cn('rounded-full p-2 lg:hidden', dark ? 'text-white' : 'text-ink-900')}
                        aria-label="Menu"
                    >
                        <Menu className="size-6" />
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 z-50 lg:hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <div
                            className="bg-ink-950/40 absolute inset-0"
                            onClick={() => setOpen(false)}
                        />
                        <motion.div
                            className="bg-paper absolute top-0 right-0 flex h-full w-[min(88vw,22rem)] flex-col p-6"
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className="flex items-center justify-between">
                                <Logo />
                                <button
                                    onClick={() => setOpen(false)}
                                    aria-label="Close"
                                    className="p-2"
                                >
                                    <X className="size-6" />
                                </button>
                            </div>

                            <nav
                                className="mt-6 flex flex-col gap-1 overflow-y-auto"
                                onClick={() => setOpen(false)}
                            >
                                {[...mainNav, ...moreNav].map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className="text-ink-900 hover:bg-ink-900/5 rounded-xl px-3 py-3 text-lg font-medium"
                                    >
                                        {item.label[locale]}
                                    </Link>
                                ))}
                                <a
                                    href={presentationPdf.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-ink-900 hover:bg-ink-900/5 rounded-xl px-3 py-3 text-lg font-medium"
                                >
                                    {presentationPdf.label[locale]}
                                </a>
                                <div className="text-ink-400 mt-3 px-3 text-xs font-semibold tracking-widest uppercase">
                                    {servicesLabel[locale]}
                                </div>
                                {services.map((s) => (
                                    <Link
                                        key={s.slug}
                                        href={`/${s.slug}`}
                                        className="text-ink-600 hover:bg-ink-900/5 rounded-xl px-3 py-2.5 text-[0.95rem]"
                                    >
                                        {s.title[locale]}
                                    </Link>
                                ))}
                            </nav>

                            <div className="mt-auto flex items-center justify-between pt-6">
                                <div className="border-ink-900/15 flex items-center rounded-full border p-0.5 text-sm font-semibold">
                                    {(['tr', 'en'] as const).map((l) => (
                                        <Link
                                            key={l}
                                            href={pathname}
                                            locale={l}
                                            replace
                                            onClick={() => setOpen(false)}
                                            aria-current={locale === l ? 'true' : undefined}
                                            className={cn(
                                                'rounded-full px-3 py-1 uppercase',
                                                locale === l
                                                    ? 'bg-ink-900 text-white'
                                                    : 'text-ink-600'
                                            )}
                                        >
                                            {l}
                                        </Link>
                                    ))}
                                </div>
                                <Link href="/iletisim">
                                    <Button size="sm">{quoteLabel[locale]}</Button>
                                </Link>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}
