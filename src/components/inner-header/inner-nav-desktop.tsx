'use client'

import {
    faArrowRight,
    faBars,
    faChevronDown,
} from '@fortawesome/free-solid-svg-icons'
import { useLocale } from 'next-intl'
import Image from 'next/image'

import type { Locale } from '@/i18n/routing'

import { FaIcon } from '@/components/ui/fa-icon'
import { homeLink } from '@/content/site-config'
import { Link, usePathname } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

import {
    activeSections,
    type CorporateItem,
    corporateItems,
    corporateLabel,
    menuLabel,
    quoteLabel,
    quoteTitle,
    servicesLabel,
    topLevelItems,
    whatWeDoItems,
} from './inner-header.constants'
import { LocaleSwitch } from './locale-switch'

const navLinkClass = (active: boolean) =>
    cn(
        'inline-flex items-center gap-1.5 px-2 py-2 text-[14px] font-bold tracking-[0.4px] whitespace-nowrap uppercase transition-colors',
        active ? 'text-brand' : 'text-white hover:text-brand'
    )

const dropdownItemClass = cn(
    'flex items-center gap-2.5 px-5 py-2 text-sm font-semibold text-white uppercase transition-colors hover:bg-brand hover:text-brand-foreground',
    "before:inline-block before:size-[5px] before:shrink-0 before:rounded-full before:bg-brand before:content-[''] hover:before:bg-brand-foreground"
)

export function InnerNavDesktop({
    mobileOpen,
    onOpenMobile,
}: {
    mobileOpen: boolean
    onOpenMobile: () => void
}) {
    const locale = useLocale() as Locale
    const pathname = usePathname()

    const active = activeSections(pathname)

    return (
        <nav className="h-20 border-b border-white/10 bg-[rgba(16,20,23,0.9)] bg-[url('/assets/images/hr-yellow.webp')] bg-bottom bg-no-repeat backdrop-blur-[5px]">
            <div className="container flex h-full max-w-[100rem] items-center justify-between gap-4 px-6 md:px-12">
                <Link
                    aria-label={homeLink.label[locale]}
                    className="flex shrink-0 items-center gap-3"
                    href="/"
                    title={locale === 'tr' ? 'Ana Sayfa' : 'Home'}>
                    <Image
                        alt="ACW İstanbul"
                        className="h-8 w-auto md:h-10"
                        height={40}
                        priority
                        src="/assets/images/logo-transparent.webp"
                        width={140}
                    />
                    <span className="hidden h-7 w-px bg-white/20 md:block" />
                    <span className="text-brand hidden text-[11px] leading-tight font-extrabold uppercase md:block">
                        Reklam
                        <br />
                        Ajansı
                    </span>
                </Link>

                <ul className="hidden items-center gap-1 xl:flex xl:gap-2.5">
                    <li>
                        <Link
                            className={navLinkClass(pathname === '/')}
                            href="/"
                            title={homeLink.label[locale]}>
                            {homeLink.label[locale]}
                        </Link>
                    </li>

                    <Dropdown
                        active={active.services}
                        items={whatWeDoItems}
                        label={servicesLabel[locale]}
                        panelWidth="min-w-[320px]"
                    />
                    <Dropdown
                        active={active.corporate}
                        items={corporateItems}
                        label={corporateLabel[locale]}
                        panelWidth="min-w-[220px]"
                    />

                    {topLevelItems.map(item => (
                        <li key={item.href}>
                            <Link
                                className={navLinkClass(pathname === item.href)}
                                href={item.href}
                                title={item.label[locale]}>
                                {item.label[locale]}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="hidden items-center gap-4 xl:flex">
                    <button
                        className="flex cursor-pointer items-center gap-2 bg-[#FFDE00] px-4 py-2 text-xs font-bold tracking-wider text-black uppercase transition-all hover:bg-[#e6c800]"
                        data-modal="teklif-al"
                        title={quoteTitle[locale]}>
                        <span>{quoteLabel[locale]}</span>
                        <FaIcon className="size-3.5" icon={faArrowRight} />
                    </button>

                    <LocaleSwitch
                        className="flex items-center text-sm font-bold text-white uppercase"
                        inactiveClassName="font-normal text-white opacity-70 hover:opacity-100"
                        separatorClassName="px-1.5 text-white/40"
                        titled
                    />
                </div>

                <button
                    aria-controls={
                        mobileOpen ? 'acw-inner-mobile-menu' : undefined
                    }
                    aria-expanded={mobileOpen}
                    aria-label={menuLabel[locale]}
                    className="text-brand cursor-pointer p-2 xl:hidden"
                    onClick={onOpenMobile}
                    title={locale === 'tr' ? 'Menüyü Aç' : 'Open Menu'}
                    type="button">
                    <FaIcon className="h-7 w-7" icon={faBars} />
                </button>
            </div>
        </nav>
    )
}

function Dropdown({
    active,
    items,
    label,
    panelWidth,
}: {
    active: boolean
    items: CorporateItem[]
    label: string
    panelWidth: string
}) {
    const locale = useLocale() as Locale

    return (
        <li className="group relative">
            <button
                className={cn(
                    navLinkClass(active),
                    'inline-flex cursor-pointer items-center gap-1.5'
                )}
                type="button">
                {label}
                <FaIcon className="text-xs" icon={faChevronDown} />
            </button>
            <div
                className={cn(
                    "invisible absolute top-full left-0 z-10 mt-2 translate-y-2 rounded-b-lg border border-t-[3px] border-[#9b950a] bg-[#1a1e22] py-3 opacity-0 shadow-2xl transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 before:absolute before:-top-2 before:left-0 before:h-2 before:w-full before:content-['']",
                    panelWidth
                )}>
                {items.map(item => (
                    <Link
                        className={dropdownItemClass}
                        href={item.href}
                        key={item.href}
                        target={item.external ? '_blank' : undefined}
                        title={item.label[locale]}>
                        {item.label[locale]}
                    </Link>
                ))}
            </div>
        </li>
    )
}
