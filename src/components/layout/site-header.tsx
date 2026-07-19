'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, usePathname } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { findNav, homeLink, mainNav, moreNav, presentationPdf, services } from '@/lib/site-config'
import type { NavItem } from '@/lib/site-config'
import { cn } from '@/lib/utils'
import { InnerHeader } from './inner-header'
import { MusicToggle } from './music-toggle'

const menuLabel = { tr: 'Menü', en: 'Menu' }
const closeLabel = { tr: 'Menüyü kapat', en: 'Close menu' }
const btHizmetleri = services.find((s) => s.slug === 'bt-hizmetleri')!
const allNav = [...mainNav, ...moreNav]

// Exact order from the legacy #menu list (see AGENTS.md task-2 brief).
// İnsan Kaynakları opens the site-wide modal on click (no page, no URL change).
const slideLinks: (NavItem & { external?: boolean; modal?: string; bold?: boolean })[] = [
    homeLink,
    findNav(allNav, '/ekip'),
    findNav(allNav, '/hakkimizda'),
    findNav(allNav, '/neler-yapiyoruz'),
    findNav(allNav, '/referanslar'),
    findNav(allNav, '/iletisim'),
    { ...presentationPdf, external: true, bold: true },
    { ...findNav(allNav, '/insan-kaynaklari'), modal: 'insan-kaynaklari' },
    { href: `/${btHizmetleri.slug}`, label: btHizmetleri.title },
    findNav(allNav, '/sikca-sorulan-sorular'),
    findNav(allNav, '/blog'),
]

export function SiteHeader({ locale }: { locale: Locale }) {
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const pathname = usePathname()
    const isHome = pathname === '/'

    // Legacy behaviour: on the homepage the hamburger (#menuToggle) starts hidden
    // and only appears past 300px of scroll — `$(window).scroll(...300<=scrollTop
    // ? show : hide)`. The hero has no hamburger; it reveals as you scroll down.
    useEffect(() => {
        if (!isHome) return
        const onScroll = () => setScrolled(window.scrollY >= 300)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [isHome])

    useEffect(() => {
        if (!isHome) return
        document.body.style.overflow = open ? 'hidden' : ''
        return () => {
            document.body.style.overflow = ''
        }
    }, [open, isHome])

    useEffect(() => {
        if (!isHome || !open) return
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(false)
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [open, isHome])

    if (!isHome) {
        return <InnerHeader locale={locale} />
    }

    // Legacy dilclassul: the TR/EN text is white by default and switches to
    // dark ink once the gold panel slides in underneath it (matches the old
    // site's checkbox-driven color swap). The equalizer bars are always
    // white — the old site never recolors them, only the language links.
    const controlText = open ? 'text-ink-900' : 'text-white'

    return (
        <header>
            <ul
                className={cn(
                    'fixed top-2.5 right-5 z-[100] flex items-center gap-5',
                    controlText
                )}
            >
                <li>
                    <MusicToggle locale={locale} />
                </li>
                <li className="flex items-center text-base font-bold uppercase">
                    <Link
                        href={pathname}
                        locale="tr"
                        replace
                        aria-current={locale === 'tr' ? 'true' : undefined}
                        className={cn(locale === 'tr' ? 'font-bold' : 'font-normal opacity-80')}
                    >
                        TR
                    </Link>
                    <span className="px-1 font-normal">/</span>
                    <Link
                        href={pathname}
                        locale="en"
                        replace
                        aria-current={locale === 'en' ? 'true' : undefined}
                        className={cn(locale === 'en' ? 'font-bold' : 'font-normal opacity-80')}
                    >
                        EN
                    </Link>
                </li>
            </ul>

            <button
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="acw-slide-menu"
                aria-label={open ? closeLabel[locale] : menuLabel[locale]}
                className={cn(
                    'fixed top-[50px] right-5 z-[90] h-8 w-[33px] transition-opacity duration-300',
                    scrolled || open ? 'opacity-100' : 'pointer-events-none opacity-0'
                )}
            >
                {/* 3 bars all centered on the button's mid-line, offset ±8px into a
                    hamburger; on open they collapse to center and rotate ±45° around
                    their own center → a clean, symmetric X. */}
                <span
                    className={cn(
                        'absolute inset-x-0 top-1/2 -mt-0.5 h-1 rounded-sm transition-all duration-500',
                        open ? 'rotate-45 bg-ink-900' : '-translate-y-[8px] bg-[#cdcdcd]'
                    )}
                />
                <span
                    className={cn(
                        'absolute inset-x-0 top-1/2 -mt-0.5 h-1 rounded-sm transition-all duration-300',
                        open ? 'opacity-0' : 'bg-[#cdcdcd]'
                    )}
                />
                <span
                    className={cn(
                        'absolute inset-x-0 top-1/2 -mt-0.5 h-1 rounded-sm transition-all duration-500',
                        open ? '-rotate-45 bg-ink-900' : 'translate-y-[8px] bg-[#cdcdcd]'
                    )}
                />
            </button>

            <AnimatePresence>
                {open && (
                    <motion.button
                        aria-label={closeLabel[locale]}
                        onClick={() => setOpen(false)}
                        className="fixed inset-0 z-[70] cursor-default"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    />
                )}
            </AnimatePresence>

            <AnimatePresence>
                {open && (
                    <motion.nav
                        id="acw-slide-menu"
                        aria-label={menuLabel[locale]}
                        className="fixed inset-y-0 right-0 z-[80] flex w-[260px] flex-col gap-1 overflow-y-auto bg-[#ddbe02] px-[50px] pt-[120px] pb-[50px]"
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ duration: 0.5, ease: [0.77, 0.2, 0.05, 1] }}
                    >
                        {slideLinks.map((item) =>
                            item.modal ? (
                                <button
                                    key={item.href}
                                    type="button"
                                    data-modal={item.modal}
                                    onClick={() => setOpen(false)}
                                    className="py-1.5 text-left text-base text-[#101417]/75 uppercase hover:text-[#101417] hover:underline"
                                >
                                    {item.label[locale]}
                                </button>
                            ) : item.external ? (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setOpen(false)}
                                    className={cn(
                                        'py-1.5 text-base text-[#101417]/75 uppercase hover:text-[#101417] hover:underline',
                                        item.bold && 'font-bold'
                                    )}
                                >
                                    {item.label[locale]}
                                </a>
                            ) : (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setOpen(false)}
                                    className="py-1.5 text-base text-[#101417]/75 uppercase hover:text-[#101417] hover:underline"
                                >
                                    {item.label[locale]}
                                </Link>
                            )
                        )}
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    )
}
