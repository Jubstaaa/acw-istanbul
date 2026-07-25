'use client'

import Image from 'next/image'

import {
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
    closeLabel,
    menuLabel,
    mobileBottomLinks,
    mobileTopLinks,
    nelerYapiyoruzNav,
    toggleServicesLabel,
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

    const isActive = (href: string) => pathname === href
    const whatWeDoActive =
        isActive(nelerYapiyoruzNav.href) ||
        whatWeDoItems.some(item => isActive(item.href))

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
                            {mobileTopLinks.map(item => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className={cn(
                                            'block py-2 text-sm font-bold uppercase',
                                            isActive(item.href)
                                                ? 'text-brand'
                                                : 'text-white'
                                        )}
                                        onClick={onClose}>
                                        {item.label[locale]}
                                    </Link>
                                </li>
                            ))}

                            <li>
                                <div className="flex items-center justify-between">
                                    <Link
                                        href={nelerYapiyoruzNav.href}
                                        className={cn(
                                            'block py-2 text-sm font-bold uppercase',
                                            whatWeDoActive
                                                ? 'text-brand'
                                                : 'text-white'
                                        )}
                                        onClick={onClose}>
                                        {nelerYapiyoruzNav.label[locale]}
                                    </Link>
                                    <button
                                        aria-controls="acw-inner-mobile-services"
                                        aria-expanded={servicesOpen}
                                        aria-label={toggleServicesLabel[locale]}
                                        className="text-brand p-2"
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
                                            id="acw-inner-mobile-services"
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{
                                                height: 'auto',
                                                opacity: 1,
                                            }}>
                                            {whatWeDoItems.map(item => (
                                                <li key={item.href}>
                                                    <Link
                                                        className="block py-1.5 text-xs font-semibold text-white/80 uppercase"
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

                            {mobileBottomLinks.map(item =>
                                item.modal ? (
                                    <li key={item.href}>
                                        <button
                                            className="block w-full py-2 text-left text-sm font-bold text-white uppercase"
                                            data-modal={item.modal}
                                            type="button"
                                            onClick={onClose}>
                                            {item.label[locale]}
                                        </button>
                                    </li>
                                ) : item.external ? (
                                    <li key={item.href}>
                                        <a
                                            className="block py-2 text-sm font-bold text-white uppercase"
                                            href={item.href}
                                            rel="noopener noreferrer"
                                            target="_blank"
                                            onClick={onClose}>
                                            {item.label[locale]}
                                        </a>
                                    </li>
                                ) : (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className={cn(
                                                'block py-2 text-sm font-bold uppercase',
                                                isActive(item.href)
                                                    ? 'text-brand'
                                                    : 'text-white'
                                            )}
                                            onClick={onClose}>
                                            {item.label[locale]}
                                        </Link>
                                    </li>
                                )
                            )}
                        </ul>
                    </motion.nav>
                )}
            </AnimatePresence>
        </>
    )
}
