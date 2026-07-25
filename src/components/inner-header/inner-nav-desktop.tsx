'use client'

import Image from 'next/image'

import {
    faBars,
    faChevronRight,
    faSortDown,
} from '@fortawesome/free-solid-svg-icons'
import { useLocale } from 'next-intl'

import { FaIcon } from '@/components/ui/fa-icon'
import { Link, usePathname } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { homeLink } from '@/lib/site-config'
import { cn } from '@/lib/utils'

import {
    allServicesLink,
    bizKimizItems,
    bizKimizToggle,
    blogNav,
    ekipNav,
    iletisimNav,
    menuLabel,
    nelerYapiyoruzNav,
    referanslarNav,
    whatWeDoItems,
} from './inner-header.constants'

const navLinkClass = (active: boolean) =>
    cn(
        'inline-flex items-center gap-2 px-[7px] py-2 text-[16px] font-bold tracking-[1px] whitespace-nowrap uppercase transition-colors',
        "before:inline-block before:size-[5px] before:shrink-0 before:rounded-full before:bg-brand before:content-['']",
        active ? 'text-brand' : 'text-white hover:text-brand'
    )

const dropdownItemClass = cn(
    'flex items-center gap-2.5 px-6 py-2.5 text-sm font-semibold text-white uppercase transition-colors hover:bg-brand hover:text-brand-foreground',
    "before:inline-block before:size-[5px] before:shrink-0 before:rounded-full before:bg-brand before:content-[''] hover:before:bg-brand-foreground"
)

export function InnerNavDesktop({
    onOpenMobile,
}: {
    onOpenMobile: () => void
}) {
    const locale = useLocale() as Locale
    const pathname = usePathname()

    const isActive = (href: string) => pathname === href
    const bizKimizActive = bizKimizItems.some(
        item => !item.external && isActive(item.href)
    )
    const whatWeDoActive =
        isActive(nelerYapiyoruzNav.href) ||
        whatWeDoItems.some(item => isActive(item.href))

    return (
        <nav className="h-18 bg-[rgba(16,20,23,0.48)] bg-[url('https://acw.fra1.cdn.digitaloceanspaces.com/static/assets/images/hr-yellow.webp')] bg-bottom bg-no-repeat backdrop-blur-[5px]">
            <div className="container flex h-full items-center justify-between gap-4">
                <Link
                    aria-label={homeLink.label[locale]}
                    className="flex shrink-0 items-center gap-3"
                    href="/">
                    <Image
                        priority
                        alt="ACW İstanbul"
                        className="h-8 w-auto md:h-10"
                        height={40}
                        src="https://acw.fra1.cdn.digitaloceanspaces.com/static/assets/images/logo-transparent.webp"
                        width={140}
                    />
                    <span className="hidden h-7 w-px bg-white/20 md:block" />
                    <span className="text-brand hidden text-[11px] leading-tight font-extrabold uppercase md:block">
                        Reklam
                        <br />
                        Ajansı
                    </span>
                </Link>

                <ul className="hidden items-center gap-0.5 lg:flex">
                    <li>
                        <Link className={navLinkClass(isActive('/'))} href="/">
                            {homeLink.label[locale]}
                        </Link>
                    </li>

                    <li className="group relative">
                        <button
                            type="button"
                            className={cn(
                                navLinkClass(bizKimizActive),
                                'inline-flex items-center gap-1'
                            )}>
                            {bizKimizToggle[locale]}
                            <FaIcon
                                className="-translate-y-[3px] text-xs"
                                icon={faSortDown}
                            />
                        </button>
                        <div className="invisible absolute top-full left-0 z-10 mt-3 min-w-[230px] translate-y-2 rounded-b-lg border border-t-[3px] border-[#9b950a] bg-[#1a1e22] py-3 opacity-0 shadow-2xl transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 before:absolute before:-top-2 before:left-0 before:h-2 before:w-full before:content-['']">
                            {bizKimizItems.map(item =>
                                item.modal ? (
                                    <button
                                        key={item.href}
                                        data-modal={item.modal}
                                        type="button"
                                        className={cn(
                                            dropdownItemClass,
                                            'w-full text-left'
                                        )}>
                                        {item.label[locale]}
                                    </button>
                                ) : item.external ? (
                                    <a
                                        key={item.href}
                                        className={dropdownItemClass}
                                        href={item.href}
                                        rel="noopener noreferrer"
                                        target="_blank">
                                        {item.label[locale]}
                                    </a>
                                ) : (
                                    <Link
                                        key={item.href}
                                        className={dropdownItemClass}
                                        href={item.href}>
                                        {item.label[locale]}
                                    </Link>
                                )
                            )}
                        </div>
                    </li>

                    <li>
                        <Link
                            className={navLinkClass(isActive(ekipNav.href))}
                            href={ekipNav.href}>
                            {ekipNav.label[locale]}
                        </Link>
                    </li>

                    <li className="group relative">
                        <button
                            type="button"
                            className={cn(
                                navLinkClass(whatWeDoActive),
                                'inline-flex items-center gap-1'
                            )}>
                            {nelerYapiyoruzNav.label[locale]}
                            <FaIcon
                                className="-translate-y-[3px] text-xs"
                                icon={faSortDown}
                            />
                        </button>
                        <div className="invisible absolute top-full left-0 z-10 mt-3 min-w-[260px] translate-y-2 rounded-b-lg border border-t-[3px] border-[#9b950a] bg-[#1a1e22] py-3 opacity-0 shadow-2xl transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 before:absolute before:-top-2 before:left-0 before:h-2 before:w-full before:content-['']">
                            {whatWeDoItems.map(item => (
                                <Link
                                    key={item.href}
                                    className={dropdownItemClass}
                                    href={item.href}>
                                    {item.label[locale]}
                                </Link>
                            ))}
                            <hr className="border-brand/10 my-2" />
                            <Link
                                href={nelerYapiyoruzNav.href}
                                className={cn(
                                    dropdownItemClass,
                                    'flex items-center justify-between'
                                )}>
                                {allServicesLink[locale]}
                                <FaIcon
                                    className="h-3.5 w-3.5"
                                    icon={faChevronRight}
                                />
                            </Link>
                        </div>
                    </li>

                    <li>
                        <Link
                            href={referanslarNav.href}
                            className={navLinkClass(
                                isActive(referanslarNav.href)
                            )}>
                            {referanslarNav.label[locale]}
                        </Link>
                    </li>
                    <li>
                        <Link
                            className={navLinkClass(isActive(iletisimNav.href))}
                            href={iletisimNav.href}>
                            {iletisimNav.label[locale]}
                        </Link>
                    </li>
                    <li>
                        <Link
                            className={navLinkClass(isActive(blogNav.href))}
                            href={blogNav.href}>
                            {blogNav.label[locale]}
                        </Link>
                    </li>
                </ul>

                <div className="hidden items-center gap-2 text-sm font-bold uppercase lg:flex">
                    <Link
                        replace
                        aria-current={locale === 'tr' ? 'true' : undefined}
                        href={pathname}
                        locale="tr"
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
                        aria-current={locale === 'en' ? 'true' : undefined}
                        href={pathname}
                        locale="en"
                        className={cn(
                            locale === 'en'
                                ? 'text-brand'
                                : 'font-normal text-white'
                        )}>
                        EN
                    </Link>
                </div>

                <button
                    aria-controls="acw-inner-mobile-menu"
                    aria-label={menuLabel[locale]}
                    className="text-brand lg:hidden"
                    type="button"
                    onClick={onOpenMobile}>
                    <FaIcon className="h-6 w-6" icon={faBars} />
                </button>
            </div>
        </nav>
    )
}
