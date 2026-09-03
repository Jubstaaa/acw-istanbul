'use client'

import Image from 'next/image'

import {
    faArrowRight,
    faBars,
    faChevronDown,
    faChevronRight,
} from '@fortawesome/free-solid-svg-icons'
import { useLocale } from 'next-intl'

import { FaIcon } from '@/components/ui/fa-icon'
import { Link, usePathname } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { homeLink } from '@/lib/site-config'
import { cn } from '@/lib/utils'

import {
    allServicesLink,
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
        'inline-flex items-center gap-1.5 px-2 py-2 text-[14px] font-bold tracking-[0.4px] whitespace-nowrap uppercase transition-colors',
        active ? 'text-brand' : 'text-white hover:text-brand'
    )

const dropdownItemClass = cn(
    'flex items-center gap-2.5 px-5 py-2 text-sm font-semibold text-white uppercase transition-colors hover:bg-brand hover:text-brand-foreground',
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
    const kurumsalActive =
        isActive('/hakkimizda') ||
        isActive(ekipNav.href) ||
        isActive('/acw-sunum.pdf') ||
        isActive('/insan-kaynaklari') ||
        isActive('/bt-hizmetleri') ||
        isActive('/sikca-sorulan-sorular')

    const whatWeDoActive =
        isActive(nelerYapiyoruzNav.href) ||
        whatWeDoItems.some(item => isActive(item.href))

    return (
        <nav className="h-20 border-b border-white/10 bg-[rgba(16,20,23,0.9)] bg-[url('https://acw.fra1.cdn.digitaloceanspaces.com/static/assets/images/hr-yellow.webp')] bg-bottom bg-no-repeat backdrop-blur-[5px]">
            <div className="container flex h-full max-w-[100rem] items-center justify-between gap-4 px-6 md:px-12">
                {/* SOL: Logo */}
                <Link
                    aria-label={homeLink.label[locale]}
                    className="flex shrink-0 items-center gap-3"
                    href="/"
                    title={locale === 'tr' ? 'Ana Sayfa' : 'Home'}>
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

                {/* ORTA: Menü Linkleri */}
                <ul className="hidden items-center gap-1 xl:flex xl:gap-2.5">
                    <li>
                        <Link
                            className={navLinkClass(isActive('/'))}
                            href="/"
                            title={locale === 'tr' ? 'Anasayfa' : 'Home'}>
                            {locale === 'tr' ? 'Anasayfa' : 'Home'}
                        </Link>
                    </li>

                    {/* HİZMETLERİMİZ (Açılır Menü) */}
                    <li className="group relative">
                        <button
                            type="button"
                            className={cn(
                                navLinkClass(whatWeDoActive),
                                'inline-flex cursor-pointer items-center gap-1.5'
                            )}>
                            {locale === 'tr'
                                ? 'Neler Yapıyoruz'
                                : 'Our Services'}
                            <FaIcon className="text-xs" icon={faChevronDown} />
                        </button>
                        <div className="invisible absolute top-full left-0 z-10 mt-2 min-w-[260px] translate-y-2 rounded-b-lg border border-t-[3px] border-[#9b950a] bg-[#1a1e22] py-3 opacity-0 shadow-2xl transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 before:absolute before:-top-2 before:left-0 before:h-2 before:w-full before:content-['']">
                            {whatWeDoItems.map(item => (
                                <Link
                                    key={item.href}
                                    className={dropdownItemClass}
                                    href={item.href}
                                    title={item.label[locale]}>
                                    {item.label[locale]}
                                </Link>
                            ))}
                            <hr className="border-brand/10 my-2" />
                            <Link
                                href={nelerYapiyoruzNav.href}
                                title={allServicesLink[locale]}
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

                    {/* KURUMSAL (Açılır Menü) */}
                    <li className="group relative">
                        <button
                            type="button"
                            className={cn(
                                navLinkClass(kurumsalActive),
                                'inline-flex cursor-pointer items-center gap-1.5'
                            )}>
                            {locale === 'tr' ? 'Kurumsal' : 'Corporate'}
                            <FaIcon className="text-xs" icon={faChevronDown} />
                        </button>
                        <div className="invisible absolute top-full left-0 z-10 mt-2 min-w-[220px] translate-y-2 rounded-b-lg border border-t-[3px] border-[#9b950a] bg-[#1a1e22] py-3 opacity-0 shadow-2xl transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 before:absolute before:-top-2 before:left-0 before:h-2 before:w-full before:content-['']">
                            <Link
                                className={dropdownItemClass}
                                href="/hakkimizda"
                                title={
                                    locale === 'tr' ? 'Hakkımızda' : 'About Us'
                                }>
                                {locale === 'tr' ? 'Hakkımızda' : 'About Us'}
                            </Link>
                            <Link
                                className={dropdownItemClass}
                                href={ekipNav.href}
                                title={ekipNav.label[locale]}>
                                {ekipNav.label[locale]}
                            </Link>
                            <Link
                                className={dropdownItemClass}
                                href="https://acw.fra1.cdn.digitaloceanspaces.com/static/acw-sunum.pdf"
                                target="_blank"
                                title={
                                    locale === 'tr'
                                        ? 'Sunum Kataloğu'
                                        : 'Presentation Catalog'
                                }>
                                {locale === 'tr'
                                    ? 'Sunum Kataloğu'
                                    : 'Presentation Catalog'}
                            </Link>
                            <button
                                data-modal="insan-kaynaklari"
                                type="button"
                                className={cn(
                                    dropdownItemClass,
                                    'w-full cursor-pointer text-left'
                                )}
                                title={
                                    locale === 'tr'
                                        ? 'İnsan Kaynakları'
                                        : 'Human Resources'
                                }>
                                {locale === 'tr'
                                    ? 'İnsan Kaynakları'
                                    : 'Human Resources'}
                            </button>
                            <Link
                                className={dropdownItemClass}
                                href="/bt-hizmetleri"
                                title={
                                    locale === 'tr'
                                        ? 'BT Hizmetleri'
                                        : 'IT Services'
                                }>
                                {locale === 'tr'
                                    ? 'BT Hizmetleri'
                                    : 'IT Services'}
                            </Link>
                            <Link
                                className={dropdownItemClass}
                                href="/sikca-sorulan-sorular"
                                title={locale === 'tr' ? 'S.S.S.' : 'F.A.Q.'}>
                                {locale === 'tr' ? 'S.S.S.' : 'F.A.Q.'}
                            </Link>
                        </div>
                    </li>

                    {/* ÇALIŞMALARIMIZ (Gelecekte açılmak üzere gizlendi) */}
                    {/* 
                    <li>
                        <Link
                            href="/calismalarimiz"
                            title={locale === 'tr' ? 'Çalışmalarımız' : 'Works'}
                            className={navLinkClass(isActive('/calismalarimiz'))}>
                            {locale === 'tr' ? 'Çalışmalarımız' : 'Works'}
                        </Link>
                    </li> 
                    */}

                    {/* REFERANSLAR */}
                    <li>
                        <Link
                            href={referanslarNav.href}
                            title={referanslarNav.label[locale]}
                            className={navLinkClass(
                                isActive(referanslarNav.href)
                            )}>
                            {referanslarNav.label[locale]}
                        </Link>
                    </li>

                    {/* BLOG */}
                    <li>
                        <Link
                            className={navLinkClass(isActive(blogNav.href))}
                            href={blogNav.href}
                            title={blogNav.label[locale]}>
                            {blogNav.label[locale]}
                        </Link>
                    </li>

                    {/* İLETİŞİM */}
                    <li>
                        <Link
                            className={navLinkClass(isActive(iletisimNav.href))}
                            href={iletisimNav.href}
                            title={iletisimNav.label[locale]}>
                            {iletisimNav.label[locale]}
                        </Link>
                    </li>
                </ul>

                {/* SAĞ: TEKLİF AL Butonu ve TR | EN Seçeneği */}
                <div className="hidden items-center gap-4 xl:flex">
                    <button
                        className="flex cursor-pointer items-center gap-2 bg-[#FFDE00] px-4 py-2 text-xs font-bold tracking-wider text-black uppercase transition-all hover:bg-[#e6c800]"
                        data-modal="teklif-al"
                        title={locale === 'tr' ? 'Teklif Al' : 'Get a Quote'}>
                        <span>
                            {locale === 'tr' ? 'TEKLİF AL' : 'GET A QUOTE'}
                        </span>
                        <FaIcon className="size-3.5" icon={faArrowRight} />
                    </button>

                    <div className="flex items-center text-sm font-bold text-white uppercase">
                        <Link
                            replace
                            aria-current={locale === 'tr' ? 'true' : undefined}
                            href={pathname}
                            locale="tr"
                            title="Türkçe"
                            className={cn(
                                locale === 'tr'
                                    ? 'text-brand'
                                    : 'font-normal text-white opacity-70 hover:opacity-100'
                            )}>
                            TR
                        </Link>
                        <span className="px-1.5 text-white/40">|</span>
                        <Link
                            replace
                            aria-current={locale === 'en' ? 'true' : undefined}
                            href={pathname}
                            locale="en"
                            title="English"
                            className={cn(
                                locale === 'en'
                                    ? 'text-brand'
                                    : 'font-normal text-white opacity-70 hover:opacity-100'
                            )}>
                            EN
                        </Link>
                    </div>
                </div>

                {/* Mobil / Tablet Menü Butonu */}
                <button
                    aria-controls="acw-inner-mobile-menu"
                    aria-label={menuLabel[locale]}
                    className="text-brand cursor-pointer p-2 xl:hidden"
                    title={locale === 'tr' ? 'Menüyü Aç' : 'Open Menu'}
                    type="button"
                    onClick={onOpenMobile}>
                    <FaIcon className="h-7 w-7" icon={faBars} />
                </button>
            </div>
        </nav>
    )
}
