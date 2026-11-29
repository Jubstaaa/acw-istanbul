'use client'

import {
    faArrowRight,
    faChevronDown,
    faXmark,
} from '@fortawesome/free-solid-svg-icons'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocale } from 'next-intl'
import Image from 'next/image'
import { useState } from 'react'

import type { Locale } from '@/i18n/routing'

import { FaIcon } from '@/components/ui/fa-icon'
import { homeLink } from '@/content/site-config'
import { Link, usePathname } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

import {
    activeSections,
    closeLabel,
    type CorporateItem,
    corporateItems,
    corporateLabel,
    menuLabel,
    quoteLabel,
    servicesLabel,
    topLevelItems,
    whatWeDoItems,
} from './inner-header.constants'
import { LocaleSwitch } from './locale-switch'

interface InnerNavMobileProps {
    onClose: () => void
    onToggleServices: () => void
    open: boolean
    servicesOpen: boolean
}

export function InnerNavMobile({
    onClose,
    onToggleServices,
    open,
    servicesOpen,
}: InnerNavMobileProps) {
    const locale = useLocale() as Locale
    const pathname = usePathname()
    const [corporateOpen, setCorporateOpen] = useState(false)

    const active = activeSections(pathname)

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
                                <LocaleSwitch
                                    className="flex items-center gap-2 text-sm font-bold uppercase"
                                    inactiveClassName="font-normal text-white"
                                    separatorClassName="text-white/40"
                                />
                                <button
                                    aria-label={closeLabel[locale]}
                                    className="text-white"
                                    onClick={onClose}
                                    type="button">
                                    <FaIcon
                                        className="h-6 w-6"
                                        icon={faXmark}
                                    />
                                </button>
                            </div>
                        </div>

                        <ul className="flex flex-col gap-1 px-5 py-4">
                            <li>
                                <Link
                                    className={topLinkClass(pathname === '/')}
                                    href="/"
                                    onClick={onClose}>
                                    {homeLink.label[locale]}
                                </Link>
                            </li>

                            <Submenu
                                active={active.services}
                                items={whatWeDoItems}
                                label={servicesLabel[locale]}
                                onClose={onClose}
                                onToggle={onToggleServices}
                                open={servicesOpen}
                                toggleLabel="Toggle services"
                            />
                            <Submenu
                                active={active.corporate}
                                items={corporateItems}
                                label={corporateLabel[locale]}
                                onClose={onClose}
                                onToggle={() => {
                                    setCorporateOpen(v => !v)
                                }}
                                open={corporateOpen}
                                toggleLabel="Toggle corporate"
                            />

                            {topLevelItems.map(item => (
                                <li key={item.href}>
                                    <Link
                                        className={topLinkClass(
                                            pathname === item.href
                                        )}
                                        href={item.href}
                                        onClick={onClose}>
                                        {item.label[locale]}
                                    </Link>
                                </li>
                            ))}

                            <li className="pt-4">
                                <button
                                    className="flex w-full cursor-pointer items-center justify-center gap-2 bg-[#FFDE00] px-4 py-3 text-xs font-bold tracking-wider text-black uppercase transition-all hover:bg-[#e6c800]"
                                    data-modal="teklif-al"
                                    onClick={onClose}>
                                    <span>{quoteLabel[locale]}</span>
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

const topLinkClass = (active: boolean) =>
    cn(
        'block py-2 text-sm font-bold uppercase',
        active ? 'text-brand' : 'text-white'
    )

function Submenu({
    active,
    items,
    label,
    onClose,
    onToggle,
    open,
    toggleLabel,
}: {
    active: boolean
    items: CorporateItem[]
    label: string
    onClose: () => void
    onToggle: () => void
    open: boolean
    toggleLabel: string
}) {
    const locale = useLocale() as Locale

    return (
        <li>
            <div className="flex items-center justify-between">
                <span className={topLinkClass(active)}>{label}</span>
                <button
                    aria-label={toggleLabel}
                    className="text-brand cursor-pointer p-2"
                    onClick={onToggle}
                    type="button">
                    <FaIcon
                        className={cn(
                            'h-4 w-4 transition-transform duration-300',
                            open && 'rotate-180'
                        )}
                        icon={faChevronDown}
                    />
                </button>
            </div>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.ul
                        animate={{ height: 'auto', opacity: 1 }}
                        className="border-brand/20 ml-3 flex flex-col gap-1 overflow-hidden border-l pl-4"
                        exit={{ height: 0, opacity: 0 }}
                        initial={{ height: 0, opacity: 0 }}>
                        {items.map(item => (
                            <li key={item.href}>
                                <Link
                                    className="hover:text-brand block py-1.5 text-xs font-semibold text-white/80 uppercase"
                                    href={item.href}
                                    onClick={onClose}
                                    target={
                                        item.external ? '_blank' : undefined
                                    }>
                                    {item.label[locale]}
                                </Link>
                            </li>
                        ))}
                    </motion.ul>
                )}
            </AnimatePresence>
        </li>
    )
}
