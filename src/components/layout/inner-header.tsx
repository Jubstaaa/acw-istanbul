'use client'

import { useEffect, useState } from 'react'

import Image from 'next/image'

import {
    faBars,
    faChevronDown,
    faChevronRight,
    faSortDown,
    faXmark,
} from '@fortawesome/free-solid-svg-icons'
import { AnimatePresence, motion } from 'framer-motion'

import { FaIcon } from '@/components/ui/fa-icon'
import { Link, usePathname } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import {
    findNav,
    homeLink,
    mainNav,
    moreNav,
    presentationPdf,
    serviceBySlug,
} from '@/lib/site-config'
import type { NavItem } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const menuLabel = { en: 'Menu', tr: 'Menü' }
const closeLabel = { en: 'Close menu', tr: 'Menüyü kapat' }
const toggleServicesLabel = {
    en: 'What We Do submenu',
    tr: 'Neler Yapıyoruz alt menüsü',
}

// "BİZ KİMİZ" is a dropdown toggle in the legacy inner navbar, distinct from
// its first item "HAKKIMIZDA" (both link to /hakkimizda) — exact wording
// from the live inner navbar (bt-hizmetleri.html / hakkimizda-en.html).
const bizKimizToggle = { en: 'Who Are We', tr: 'Biz Kimiz' }
const hakkimizdaItem = { en: 'About Us', tr: 'Hakkımızda' }
const allServicesLink = { en: 'All Services', tr: 'Tüm Hizmetlerimiz' }

// Inner navbar wording: short "Ekip" / "Referanslar" (client preference).
const ekipNav: NavItem = { href: '/ekip', label: { en: 'Team', tr: 'Ekip' } }
const nelerYapiyoruzNav = findNav(mainNav, '/neler-yapiyoruz')
const referanslarNav: NavItem = {
    href: '/referanslar',
    label: { en: 'References', tr: 'Referanslar' },
}
const iletisimNav = findNav(mainNav, '/iletisim')
const blogNav = findNav(mainNav, '/blog')
// İnsan Kaynakları is a site-wide popup (#insan-kaynaklari), not a route.
const insanKaynaklariNav = {
    ...findNav(moreNav, '/insan-kaynaklari'),
    modal: 'insan-kaynaklari',
}
const sssNav = findNav(moreNav, '/sikca-sorulan-sorular')
const btHizmetleriNav: NavItem = {
    href: '/bt-hizmetleri',
    label: serviceBySlug('bt-hizmetleri')!.title,
}

// Legacy "NELER YAPIYORUZ" dropdown order — every service except BT
// Hizmetleri (which lives in the BİZ KİMİZ dropdown instead).
const whatWeDoSlugs = [
    'grafik-tasarim',
    'sosyal-medya-yonetimi',
    'web-tasarim-ve-e-ticaret-yazilim',
    'tanitim-ve-reklam-filmi',
    'icerik-yonetimi-ve-seo-calismalari',
    'yapay-zeka',
    'reklam-fotografciligi',
    'pr-ve-organizasyon',
]
const whatWeDoItems: NavItem[] = whatWeDoSlugs.map(slug => ({
    href: `/${slug}`,
    label: serviceBySlug(slug)!.title,
}))

const bizKimizItems: (NavItem & { external?: boolean; modal?: string })[] = [
    { href: '/hakkimizda', label: hakkimizdaItem },
    { ...presentationPdf, external: true },
    insanKaynaklariNav,
    btHizmetleriNav,
    sssNav,
]

// Flat, exact order of the legacy offcanvas mobile menu.
const mobileTopLinks: NavItem[] = [
    homeLink,
    { href: '/hakkimizda', label: bizKimizToggle },
    ekipNav,
]
const mobileBottomLinks: (NavItem & { external?: boolean; modal?: string })[] =
    [
        referanslarNav,
        { ...presentationPdf, external: true },
        insanKaynaklariNav,
        btHizmetleriNav,
        sssNav,
        iletisimNav,
        blogNav,
    ]

export function InnerHeader({ locale }: { locale: Locale }) {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
    const pathname = usePathname()

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : ''
        return () => {
            document.body.style.overflow = ''
        }
    }, [mobileOpen])

    useEffect(() => {
        if (!mobileOpen) return
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setMobileOpen(false)
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [mobileOpen])

    const isActive = (href: string) => pathname === href
    const bizKimizActive = bizKimizItems.some(
        item => !item.external && isActive(item.href)
    )
    const whatWeDoActive =
        isActive(nelerYapiyoruzNav.href) ||
        whatWeDoItems.some(item => isActive(item.href))

    // Legacy .nav-item::before — 5px yellow dot before every desktop item.
    const navLinkClass = (active: boolean) =>
        cn(
            'inline-flex items-center gap-2 px-[7px] py-2 text-[16px] font-bold tracking-[1px] whitespace-nowrap uppercase transition-colors',
            "before:inline-block before:size-[5px] before:shrink-0 before:rounded-full before:bg-[#ffe900] before:content-['']",
            active ? 'text-brand' : 'text-white hover:text-brand'
        )

    const dropdownItemClass = cn(
        'flex items-center gap-2.5 px-6 py-2.5 text-sm font-semibold text-white uppercase transition-colors hover:bg-brand hover:text-brand-foreground',
        // Legacy yellow nav dot on the left of every dropdown item; on hover the
        // row goes yellow, so the dot flips dark to stay visible.
        "before:inline-block before:size-[5px] before:shrink-0 before:rounded-full before:bg-[#ffe900] before:content-[''] hover:before:bg-brand-foreground"
    )

    return (
        <header className="fixed inset-x-0 top-0 z-[100]">
            {/* Legacy .alt-header-bg — rgb(16 20 23 / 48%) + blur(5px) with the
                centered hr-yellow.png gradient line at the bottom edge. */}
            <nav className="h-18 bg-[rgba(16,20,23,0.48)] bg-[url('/assets/images/hr-yellow.png')] bg-bottom bg-no-repeat backdrop-blur-[5px]">
                <div className="container-x flex h-full items-center justify-between gap-4">
                    <Link
                        aria-label={homeLink.label[locale]}
                        className="flex shrink-0 items-center gap-3"
                        href="/">
                        <Image
                            priority
                            alt="ACW İstanbul"
                            className="h-8 w-auto md:h-10"
                            height={40}
                            src="/assets/images/logo-transparent.png"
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
                            <Link
                                className={navLinkClass(isActive('/'))}
                                href="/">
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
                                href={ekipNav.href}
                                className={navLinkClass(
                                    isActive(ekipNav.href)
                                )}>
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
                                href={iletisimNav.href}
                                className={navLinkClass(
                                    isActive(iletisimNav.href)
                                )}>
                                {iletisimNav.label[locale]}
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={blogNav.href}
                                className={navLinkClass(
                                    isActive(blogNav.href)
                                )}>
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
                        aria-expanded={mobileOpen}
                        aria-label={menuLabel[locale]}
                        className="text-brand lg:hidden"
                        type="button"
                        onClick={() => setMobileOpen(true)}>
                        <FaIcon className="h-6 w-6" icon={faBars} />
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {mobileOpen && (
                    <motion.button
                        animate={{ opacity: 1 }}
                        aria-label={closeLabel[locale]}
                        className="fixed inset-0 z-[110] cursor-default bg-black/60"
                        exit={{ opacity: 0 }}
                        initial={{ opacity: 0 }}
                        onClick={() => setMobileOpen(false)}
                    />
                )}
            </AnimatePresence>

            <AnimatePresence>
                {mobileOpen && (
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
                            <Link href="/" onClick={() => setMobileOpen(false)}>
                                <Image
                                    alt="ACW İstanbul"
                                    className="h-8 w-auto"
                                    height={40}
                                    src="/assets/images/logo-transparent.png"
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
                                    onClick={() => setMobileOpen(false)}>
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
                                        onClick={() => setMobileOpen(false)}>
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
                                        onClick={() => setMobileOpen(false)}>
                                        {nelerYapiyoruzNav.label[locale]}
                                    </Link>
                                    <button
                                        aria-controls="acw-inner-mobile-services"
                                        aria-expanded={mobileServicesOpen}
                                        aria-label={toggleServicesLabel[locale]}
                                        className="text-brand p-2"
                                        type="button"
                                        onClick={() =>
                                            setMobileServicesOpen(v => !v)
                                        }>
                                        <FaIcon
                                            icon={faChevronDown}
                                            className={cn(
                                                'h-4 w-4 transition-transform duration-300',
                                                mobileServicesOpen &&
                                                    'rotate-180'
                                            )}
                                        />
                                    </button>
                                </div>
                                <AnimatePresence initial={false}>
                                    {mobileServicesOpen && (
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
                                                        onClick={() =>
                                                            setMobileOpen(false)
                                                        }>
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
                                                    onClick={() =>
                                                        setMobileOpen(false)
                                                    }>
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
                                            onClick={() =>
                                                setMobileOpen(false)
                                            }>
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
                                            onClick={() =>
                                                setMobileOpen(false)
                                            }>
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
                                            onClick={() =>
                                                setMobileOpen(false)
                                            }>
                                            {item.label[locale]}
                                        </Link>
                                    </li>
                                )
                            )}
                        </ul>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    )
}
