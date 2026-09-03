'use client'

import { useState } from 'react'

import Image from 'next/image'

import {
    faArrowRight,
    faChevronDown,
    faChevronRight,
    faXmark,
} from '@fortawesome/free-solid-svg-icons'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocale } from 'next-intl'

import { FaIcon } from '@/components/ui/fa-icon'
import { Link, usePathname } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { cn } from '@/lib/utils'

import {
    allServicesLink,
    blogNav,
    closeLabel,
    ekipNav,
    iletisimNav,
    menuLabel,
    nelerYapiyoruzNav,
    referanslarNav,
    whatWeDoItems,
} from './inner-header.constants'

interface InnerNavMobileProps {
    open: boolean
    servicesOpen: boolean
    onClose: () => void
    onToggleServices: () => void
}

export function InnerNavMobile({
    open,
    servicesOpen,
    onClose,
    onToggleServices,
}: InnerNavMobileProps) {
    const locale = useLocale() as Locale
    const pathname = usePathname()
    const [corporateOpen, setCorporateOpen] = useState(false)

    const isActive = (href: string) => pathname === href
    const whatWeDoActive =
        isActive(nelerYapiyoruzNav.href) ||
        whatWeDoItems.some(item => isActive(item.href))

    const kurumsalActive =
        isActive('/hakkimizda') ||
        isActive(ekipNav.href) ||
        isActive('/acw-sunum.pdf') ||
        isActive('/insan-kaynaklari') ||
        isActive('/bt-hizmetleri') ||
        isActive('/sikca-sorulan-sorular')

    return (
        <>
            <AnimatePresence>
                {open && (
                    <motion.button
                        animate={{ opacity: 1 }}
                        aria-label={closeLabel[locale]}
                        className="fixed inset-0 z-[110] cursor-default bg-black/60"
                        exit={{ opacity: 0 }}
                        initial={{ opacity: 0 }}
                        onClick={onClose}
                    />
                )}
            </AnimatePresence>

            <AnimatePresence>
                {open && (
                    <motion.nav
                        animate={{ x: 0 }}
                        aria-label={menuLabel[locale]}
                        className="border-brand/30 bg-ink-900 fixed inset-y-0 right-0 z-[120] flex w-[85%] max-w-[320px] flex-col overflow-y-auto border-l"
                        exit={{ x: '100%' }}
                        id="acw-inner-mobile-menu"
                        initial={{ x: '100%' }}
                        transition={{
                            duration: 0.4,
                            ease: [0.77, 0.2, 0.05, 1],
                        }}>
                        <div className="border-brand/10 flex items-center justify-between border-b px-5 py-4">
                            <Link href="/" onClick={onClose}>
                                <Image
                                    alt="ACW İstanbul"
                                    className="h-8 w-auto"
                                    height={40}
                                    src="https://acw.fra1.cdn.digitaloceanspaces.com/static/assets/images/logo-transparent.webp"
                                    width={140}
                                />
                            </Link>
                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-2 text-sm font-bold uppercase">
                                    <Link
                                        replace
                                        href={pathname}
                                        locale="tr"
                                        aria-current={
                                            locale === 'tr' ? 'true' : undefined
                                        }
                                        className={cn(
                                            locale === 'tr'
                                                ? 'text-brand'
                                                : 'font-normal text-white'
                                        )}>
                                        TR
                                    </Link>
                                    <span className="text-white/40">|</span>
                                    <Link
                                        replace
                                        href={pathname}
                                        locale="en"
                                        aria-current={
                                            locale === 'en' ? 'true' : undefined
                                        }
                                        className={cn(
                                            locale === 'en'
                                                ? 'text-brand'
                                                : 'font-normal text-white'
                                        )}>
                                        EN
                                    </Link>
                                </div>
                                <button
                                    aria-label={closeLabel[locale]}
                                    className="text-white"
                                    type="button"
                                    onClick={onClose}>
                                    <FaIcon
                                        className="h-6 w-6"
                                        icon={faXmark}
                                    />
                                </button>
                            </div>
                        </div>

                        <ul className="flex flex-col gap-1 px-5 py-4">
                            {/* Anasayfa */}
                            <li>
                                <Link
                                    href="/"
                                    className={cn(
                                        'block py-2 text-sm font-bold uppercase',
                                        isActive('/')
                                            ? 'text-brand'
                                            : 'text-white'
                                    )}
                                    onClick={onClose}>
                                    {locale === 'tr' ? 'Anasayfa' : 'Home'}
                                </Link>
                            </li>

                            {/* Hizmetlerimiz (Açılır Menü) */}
                            <li>
                                <div className="flex items-center justify-between">
                                    <span
                                        className={cn(
                                            'block py-2 text-sm font-bold uppercase',
                                            whatWeDoActive
                                                ? 'text-brand'
                                                : 'text-white'
                                        )}>
                                        {locale === 'tr'
                                            ? 'Neler Yapıyoruz'
                                            : 'Our Services'}
                                    </span>
                                    <button
                                        aria-label="Toggle services"
                                        className="text-brand cursor-pointer p-2"
                                        type="button"
                                        onClick={onToggleServices}>
                                        <FaIcon
                                            icon={faChevronDown}
                                            className={cn(
                                                'h-4 w-4 transition-transform duration-300',
                                                servicesOpen && 'rotate-180'
                                            )}
                                        />
                                    </button>
                                </div>
                                <AnimatePresence initial={false}>
                                    {servicesOpen && (
                                        <motion.ul
                                            className="border-brand/20 ml-3 flex flex-col gap-1 overflow-hidden border-l pl-4"
                                            exit={{ height: 0, opacity: 0 }}
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{
                                                height: 'auto',
                                                opacity: 1,
                                            }}>
                                            {whatWeDoItems.map(item => (
                                                <li key={item.href}>
                                                    <Link
                                                        className="hover:text-brand block py-1.5 text-xs font-semibold text-white/80 uppercase"
                                                        href={item.href}
                                                        onClick={onClose}>
                                                        {item.label[locale]}
                                                    </Link>
                                                </li>
                                            ))}
                                            <li>
                                                <Link
                                                    className="text-brand flex items-center gap-1 py-1.5 text-xs font-bold uppercase"
                                                    href={
                                                        nelerYapiyoruzNav.href
                                                    }
                                                    onClick={onClose}>
                                                    {allServicesLink[locale]}
                                                    <FaIcon
                                                        className="h-3 w-3"
                                                        icon={faChevronRight}
                                                    />
                                                </Link>
                                            </li>
                                        </motion.ul>
                                    )}
                                </AnimatePresence>
                            </li>

                            {/* Kurumsal (Açılır Menü) */}
                            <li>
                                <div className="flex items-center justify-between">
                                    <span
                                        className={cn(
                                            'block py-2 text-sm font-bold uppercase',
                                            kurumsalActive
                                                ? 'text-brand'
                                                : 'text-white'
                                        )}>
                                        {locale === 'tr'
                                            ? 'Kurumsal'
                                            : 'Corporate'}
                                    </span>
                                    <button
                                        aria-label="Toggle corporate"
                                        className="text-brand cursor-pointer p-2"
                                        type="button"
                                        onClick={() =>
                                            setCorporateOpen(v => !v)
                                        }>
                                        <FaIcon
                                            icon={faChevronDown}
                                            className={cn(
                                                'h-4 w-4 transition-transform duration-300',
                                                corporateOpen && 'rotate-180'
                                            )}
                                        />
                                    </button>
                                </div>
                                <AnimatePresence initial={false}>
                                    {corporateOpen && (
                                        <motion.ul
                                            className="border-brand/20 ml-3 flex flex-col gap-1 overflow-hidden border-l pl-4"
                                            exit={{ height: 0, opacity: 0 }}
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{
                                                height: 'auto',
                                                opacity: 1,
                                            }}>
                                            <li>
                                                <Link
                                                    className="hover:text-brand block py-1.5 text-xs font-semibold text-white/80 uppercase"
                                                    href="/hakkimizda"
                                                    onClick={onClose}>
                                                    {locale === 'tr'
                                                        ? 'Hakkımızda'
                                                        : 'About Us'}
                                                </Link>
                                            </li>
                                            <li>
                                                <Link
                                                    className="hover:text-brand block py-1.5 text-xs font-semibold text-white/80 uppercase"
                                                    href={ekipNav.href}
                                                    onClick={onClose}>
                                                    {ekipNav.label[locale]}
                                                </Link>
                                            </li>
                                            <li>
                                                <Link
                                                    className="hover:text-brand block py-1.5 text-xs font-semibold text-white/80 uppercase"
                                                    href="https://acw.fra1.cdn.digitaloceanspaces.com/static/acw-sunum.pdf"
                                                    target="_blank"
                                                    onClick={onClose}>
                                                    {locale === 'tr'
                                                        ? 'Sunum Kataloğu'
                                                        : 'Presentation Catalog'}
                                                </Link>
                                            </li>
                                            <li>
                                                <button
                                                    className="hover:text-brand block w-full cursor-pointer py-1.5 text-left text-xs font-semibold text-white/80 uppercase"
                                                    data-modal="insan-kaynaklari"
                                                    type="button"
                                                    onClick={onClose}>
                                                    {locale === 'tr'
                                                        ? 'İnsan Kaynakları'
                                                        : 'Human Resources'}
                                                </button>
                                            </li>
                                            <li>
                                                <Link
                                                    className="hover:text-brand block py-1.5 text-xs font-semibold text-white/80 uppercase"
                                                    href="/bt-hizmetleri"
                                                    onClick={onClose}>
                                                    {locale === 'tr'
                                                        ? 'BT Hizmetleri'
                                                        : 'IT Services'}
                                                </Link>
                                            </li>
                                            <li>
                                                <Link
                                                    className="hover:text-brand block py-1.5 text-xs font-semibold text-white/80 uppercase"
                                                    href="/sikca-sorulan-sorular"
                                                    onClick={onClose}>
                                                    {locale === 'tr'
                                                        ? 'S.S.S.'
                                                        : 'F.A.Q.'}
                                                </Link>
                                            </li>
                                        </motion.ul>
                                    )}
                                </AnimatePresence>
                            </li>

                            {/* Çalışmalarımız (Gelecekte açılmak üzere gizlendi) */}
                            {/* 
                            <li>
                                <Link
                                    href="/calismalarimiz"
                                    title={locale === 'tr' ? 'Çalışmalarımız' : 'Works'}
                                    className={cn(
                                        'block py-2 text-sm font-bold uppercase',
                                        isActive('/calismalarimiz') ? 'text-brand' : 'text-white'
                                    )}
                                    onClick={onClose}>
                                    {locale === 'tr' ? 'Çalışmalarımız' : 'Works'}
                                </Link>
                            </li> 
                            */}

                            {/* Referanslar */}
                            <li>
                                <Link
                                    href={referanslarNav.href}
                                    className={cn(
                                        'block py-2 text-sm font-bold uppercase',
                                        isActive(referanslarNav.href)
                                            ? 'text-brand'
                                            : 'text-white'
                                    )}
                                    onClick={onClose}>
                                    {referanslarNav.label[locale]}
                                </Link>
                            </li>

                            {/* Blog */}
                            <li>
                                <Link
                                    href={blogNav.href}
                                    className={cn(
                                        'block py-2 text-sm font-bold uppercase',
                                        isActive(blogNav.href)
                                            ? 'text-brand'
                                            : 'text-white'
                                    )}
                                    onClick={onClose}>
                                    {blogNav.label[locale]}
                                </Link>
                            </li>

                            {/* İletişim */}
                            <li>
                                <Link
                                    href={iletisimNav.href}
                                    className={cn(
                                        'block py-2 text-sm font-bold uppercase',
                                        isActive(iletisimNav.href)
                                            ? 'text-brand'
                                            : 'text-white'
                                    )}
                                    onClick={onClose}>
                                    {iletisimNav.label[locale]}
                                </Link>
                            </li>

                            {/* Teklif Al Butonu */}
                            <li className="pt-4">
                                <button
                                    className="flex w-full cursor-pointer items-center justify-center gap-2 bg-[#FFDE00] px-4 py-3 text-xs font-bold tracking-wider text-black uppercase transition-all hover:bg-[#e6c800]"
                                    data-modal="teklif-al"
                                    onClick={onClose}>
                                    <span>
                                        {locale === 'tr'
                                            ? 'TEKLİF AL'
                                            : 'GET A QUOTE'}
                                    </span>
                                    <FaIcon
                                        className="size-3.5"
                                        icon={faArrowRight}
                                    />
                                </button>
                            </li>
                        </ul>
                    </motion.nav>
                )}
            </AnimatePresence>
        </>
    )
}
