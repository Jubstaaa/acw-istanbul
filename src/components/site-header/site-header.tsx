'use client'

import { useEffect, useState } from 'react'

import { AnimatePresence, motion } from 'framer-motion'
import { useLocale } from 'next-intl'

import { InnerHeader } from '@/components/inner-header/inner-header'
import { MusicToggle } from '@/components/music-toggle/music-toggle'
import { Link, usePathname } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import {
    findNav,
    homeLink,
    mainNav,
    moreNav,
    presentationPdf,
    services,
} from '@/lib/site-config'
import type { NavItem } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const menuLabel = { en: 'Menu', tr: 'Menü' }
const closeLabel = { en: 'Close menu', tr: 'Menüyü kapat' }
const btHizmetleri = services.find(s => s.slug === 'bt-hizmetleri')!
const allNav = [...mainNav, ...moreNav]

const slideLinks: (NavItem & {
    bold?: boolean
    external?: boolean
    modal?: string
})[] = [
    homeLink,
    findNav(allNav, '/ekip'),
    findNav(allNav, '/hakkimizda'),
    findNav(allNav, '/neler-yapiyoruz'),
    findNav(allNav, '/referanslar'),
    findNav(allNav, '/iletisim'),
    { ...presentationPdf, bold: true, external: true },
    { ...findNav(allNav, '/insan-kaynaklari'), modal: 'insan-kaynaklari' },
    { href: `/${btHizmetleri.slug}`, label: btHizmetleri.title },
    findNav(allNav, '/sikca-sorulan-sorular'),
    findNav(allNav, '/blog'),
]

export function SiteHeader() {
    const locale = useLocale() as Locale
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const pathname = usePathname()
    const isHome = pathname === '/'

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
        return <InnerHeader />
    }

    const controlText = open ? 'text-ink-900' : 'text-white'

    return (
        <header>
            <ul
                className={cn(
                    'fixed top-2.5 right-5 z-[100] flex items-center gap-5',
                    controlText
                )}>
                <li>
                    <MusicToggle />
                </li>
                <li className="flex items-center text-base font-bold uppercase">
                    <Link
                        replace
                        aria-current={locale === 'tr' ? 'true' : undefined}
                        href={pathname}
                        locale="tr"
                        className={cn(
                            locale === 'tr'
                                ? 'font-bold'
                                : 'font-normal opacity-80'
                        )}>
                        TR
                    </Link>
                    <span className="px-1 font-normal">/</span>
                    <Link
                        replace
                        aria-current={locale === 'en' ? 'true' : undefined}
                        href={pathname}
                        locale="en"
                        className={cn(
                            locale === 'en'
                                ? 'font-bold'
                                : 'font-normal opacity-80'
                        )}>
                        EN
                    </Link>
                </li>
            </ul>

            <button
                aria-controls="acw-slide-menu"
                aria-expanded={open}
                aria-label={open ? closeLabel[locale] : menuLabel[locale]}
                className={cn(
                    'fixed top-[50px] right-5 z-[90] h-8 w-[33px] transition-opacity duration-300',
                    scrolled || open
                        ? 'opacity-100'
                        : 'pointer-events-none opacity-0'
                )}
                onClick={() => setOpen(v => !v)}>
                <span
                    className={cn(
                        'absolute inset-x-0 top-1/2 -mt-0.5 h-1 rounded-sm transition-all duration-500',
                        open
                            ? 'bg-ink-900 rotate-45'
                            : '-translate-y-[8px] bg-[#cdcdcd]'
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
                        open
                            ? 'bg-ink-900 -rotate-45'
                            : 'translate-y-[8px] bg-[#cdcdcd]'
                    )}
                />
            </button>

            <AnimatePresence>
                {open && (
                    <motion.button
                        animate={{ opacity: 1 }}
                        aria-label={closeLabel[locale]}
                        className="fixed inset-0 z-[70] cursor-default"
                        exit={{ opacity: 0 }}
                        initial={{ opacity: 0 }}
                        onClick={() => setOpen(false)}
                    />
                )}
            </AnimatePresence>

            <AnimatePresence>
                {open && (
                    <motion.nav
                        animate={{ x: 0 }}
                        aria-label={menuLabel[locale]}
                        className="fixed inset-y-0 right-0 z-[80] flex w-[260px] flex-col gap-1 overflow-y-auto bg-[#ddbe02] px-[50px] pt-[120px] pb-[50px]"
                        exit={{ x: '100%' }}
                        id="acw-slide-menu"
                        initial={{ x: '100%' }}
                        transition={{
                            duration: 0.5,
                            ease: [0.77, 0.2, 0.05, 1],
                        }}>
                        {slideLinks.map(item =>
                            item.modal ? (
                                <button
                                    key={item.href}
                                    className="py-1.5 text-left text-base text-[#101417]/75 uppercase hover:text-[#101417] hover:underline"
                                    data-modal={item.modal}
                                    type="button"
                                    onClick={() => setOpen(false)}>
                                    {item.label[locale]}
                                </button>
                            ) : item.external ? (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    rel="noopener noreferrer"
                                    target="_blank"
                                    className={cn(
                                        'py-1.5 text-base text-[#101417]/75 uppercase hover:text-[#101417] hover:underline',
                                        item.bold && 'font-bold'
                                    )}
                                    onClick={() => setOpen(false)}>
                                    {item.label[locale]}
                                </a>
                            ) : (
                                <Link
                                    key={item.href}
                                    className="py-1.5 text-base text-[#101417]/75 uppercase hover:text-[#101417] hover:underline"
                                    href={item.href}
                                    onClick={() => setOpen(false)}>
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
