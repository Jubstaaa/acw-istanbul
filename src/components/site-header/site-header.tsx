'use client'

import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocale } from 'next-intl'
import Image from 'next/image'
import { useEffect, useState } from 'react'

import type { Locale } from '@/i18n/routing'
import type { SiteSettings } from '@/lib/cms'
import type { NavItem } from '@/lib/site-config'

import { InnerHeader } from '@/components/inner-header/inner-header'
import { MusicToggle } from '@/components/music-toggle/music-toggle'
import { FaIcon } from '@/components/ui/fa-icon'
import { Link, usePathname } from '@/i18n/navigation'
import {
    findNav,
    homeLink,
    mainNav,
    moreNav,
    presentationPdf,
    services,
} from '@/lib/site-config'
import { cn } from '@/lib/utils'

interface SlideLink extends NavItem {
    bold?: boolean
    external?: boolean
    modal?: string
}

const btHizmetleri = services.find(s => s.slug === 'bt-hizmetleri')
if (!btHizmetleri) throw new Error('services has no bt-hizmetleri entry')
const allNav = [...mainNav, ...moreNav]

const menuLabel = { en: 'Menu', tr: 'Menü' }
const closeLabel = { en: 'Close menu', tr: 'Menüyü kapat' }

const slideLinks: SlideLink[] = [
    homeLink,
    findNav(allNav, '/hakkimizda'),
    findNav(allNav, '/neler-yapiyoruz'),
    findNav(allNav, '/ekip'),
    findNav(allNav, '/referanslar'),
    findNav(allNav, '/iletisim'),
    { ...presentationPdf, bold: true, external: true },
    findNav(allNav, '/insan-kaynaklari'),
    { href: `/${btHizmetleri.slug}`, label: btHizmetleri.title },
    findNav(allNav, '/sikca-sorulan-sorular'),
    findNav(allNav, '/blog'),
]

export function SiteHeader({ socials }: { socials: SiteSettings['socials'] }) {
    const locale = useLocale() as Locale
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const pathname = usePathname()
    const isHome = pathname === '/'

    useEffect(() => {
        if (!isHome) return
        const onScroll = () => {
            setScrolled(window.scrollY >= 300)
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => {
            window.removeEventListener('scroll', onScroll)
        }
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
        return () => {
            window.removeEventListener('keydown', onKeyDown)
        }
    }, [open, isHome])

    if (!isHome) {
        return <InnerHeader />
    }

    const controlText = open ? 'text-ink-900' : 'text-white'

    return (
        <header>
            <ul
                className={cn(
                    'fixed top-2.5 right-5 z-[100] flex items-end gap-5',
                    controlText
                )}>
                <li className="hidden md:block">
                    <MusicToggle />
                </li>
                <li className="hidden items-center text-base leading-none font-bold uppercase md:flex">
                    <Link
                        aria-current={locale === 'tr' ? 'true' : undefined}
                        className={cn(
                            locale === 'tr'
                                ? 'font-bold'
                                : 'font-normal opacity-80'
                        )}
                        href={pathname}
                        locale="tr"
                        replace>
                        TR
                    </Link>
                    <span className="px-1 font-normal">/</span>
                    <Link
                        aria-current={locale === 'en' ? 'true' : undefined}
                        className={cn(
                            locale === 'en'
                                ? 'font-bold'
                                : 'font-normal opacity-80'
                        )}
                        href={pathname}
                        locale="en"
                        replace>
                        EN
                    </Link>
                </li>
            </ul>

            <button
                aria-controls="acw-slide-menu"
                aria-expanded={open}
                aria-label={open ? closeLabel[locale] : menuLabel[locale]}
                className={cn(
                    'fixed top-4 right-4 h-8 w-[33px] opacity-100 transition-opacity duration-300 md:top-[50px] md:right-5',

                    open ? 'z-[1320]' : 'z-[1150]',
                    !(scrolled || open) && 'md:pointer-events-none md:opacity-0'
                )}
                onClick={() => {
                    setOpen(v => !v)
                }}>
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
                        className="fixed inset-0 z-[1300] cursor-default"
                        exit={{ opacity: 0 }}
                        initial={{ opacity: 0 }}
                        onClick={() => {
                            setOpen(false)
                        }}
                    />
                )}
            </AnimatePresence>

            <AnimatePresence>
                {open && (
                    <motion.nav
                        animate={{ x: 0 }}
                        aria-label={menuLabel[locale]}
                        className="bg-ink-900 fixed inset-y-0 right-0 z-[1310] flex w-[260px] flex-col gap-1 overflow-y-auto px-[50px] pt-[70px] pb-[50px]"
                        exit={{ x: '100%' }}
                        id="acw-slide-menu"
                        initial={{ x: '100%' }}
                        transition={{
                            duration: 0.5,
                            ease: [0.77, 0.2, 0.05, 1],
                        }}>
                        <button
                            aria-label={closeLabel[locale]}
                            className="text-brand absolute top-4 right-5"
                            onClick={() => {
                                setOpen(false)
                            }}
                            type="button">
                            <FaIcon className="size-5" icon={faXmark} />
                        </button>

                        {slideLinks.map(item =>
                            item.modal ? (
                                <button
                                    className="hover:text-brand py-1.5 text-left text-base text-white uppercase hover:underline"
                                    data-modal={item.modal}
                                    key={item.href}
                                    onClick={() => {
                                        setOpen(false)
                                    }}
                                    type="button">
                                    {item.label[locale]}
                                </button>
                            ) : item.external ? (
                                <a
                                    className={cn(
                                        'hover:text-brand py-1.5 text-base text-white uppercase hover:underline',
                                        item.bold && 'font-bold'
                                    )}
                                    href={item.href}
                                    key={item.href}
                                    onClick={() => {
                                        setOpen(false)
                                    }}
                                    rel="noopener noreferrer"
                                    target="_blank">
                                    {item.label[locale]}
                                </a>
                            ) : (
                                <Link
                                    className="hover:text-brand py-1.5 text-base text-white uppercase hover:underline"
                                    href={item.href}
                                    key={item.href}
                                    onClick={() => {
                                        setOpen(false)
                                    }}>
                                    {item.label[locale]}
                                </Link>
                            )
                        )}

                        <div className="mt-4 flex items-center gap-2 text-base font-bold uppercase">
                            <Link
                                aria-current={
                                    locale === 'tr' ? 'true' : undefined
                                }
                                className={cn(
                                    locale === 'tr'
                                        ? 'text-brand'
                                        : 'text-white'
                                )}
                                href={pathname}
                                locale="tr"
                                onClick={() => {
                                    setOpen(false)
                                }}
                                replace>
                                TR
                            </Link>
                            <span className="text-white/40">/</span>
                            <Link
                                aria-current={
                                    locale === 'en' ? 'true' : undefined
                                }
                                className={cn(
                                    locale === 'en'
                                        ? 'text-brand'
                                        : 'text-white'
                                )}
                                href={pathname}
                                locale="en"
                                onClick={() => {
                                    setOpen(false)
                                }}
                                replace>
                                EN
                            </Link>
                        </div>

                        <ul className="mt-4 flex flex-wrap gap-3">
                            {socials.map(social => (
                                <li key={social.label}>
                                    <a
                                        aria-label={social.label}
                                        href={social.url}
                                        rel="noopener noreferrer"
                                        target="_blank">
                                        {social.icon && (
                                            <Image
                                                alt={social.label}
                                                className="size-5"
                                                height={20}
                                                src={social.icon}
                                                width={20}
                                            />
                                        )}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    )
}
