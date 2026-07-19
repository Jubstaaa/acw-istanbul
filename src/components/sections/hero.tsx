'use client'

import { useEffect, useState } from 'react'

import Image from 'next/image'

import { AnimatePresence, motion } from 'framer-motion'

import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import {
    findNav,
    heroQuotes,
    heroTitle,
    homeLink,
    mainNav,
    moreNav,
    presentationPdf,
    services,
    siteConfig,
} from '@/lib/site-config'
import type { NavItem } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const POSTER = '/media/video/istanbul-reklam-ajanslari.webp'

// Exact order from the legacy bottom `nav.welcome` list (ANASAYFA → EKİP →
// BİZ KİMİZ → NELER YAPIYORUZ → REFERANSLAR → İLETİŞİM).
const welcomeLinks: NavItem[] = [
    homeLink,
    findNav(mainNav, '/ekip'),
    findNav(mainNav, '/hakkimizda'),
    findNav(mainNav, '/neler-yapiyoruz'),
    findNav(mainNav, '/referanslar'),
    findNav(mainNav, '/iletisim'),
]

const btHizmetleri = services.find(s => s.slug === 'bt-hizmetleri')!

// Middle column of the legacy bottom `nav.welcome` grid (SUNUM KATALOĞU →
// İNSAN KAYNAKLARI → BT HİZMETLERİ → S.S.S. → BLOG).
const bottomMiddleLinks: (NavItem & {
    bold?: boolean
    external?: boolean
    modal?: string
})[] = [
    { ...presentationPdf, bold: true, external: true },
    { ...findNav(moreNav, '/insan-kaynaklari'), modal: 'insan-kaynaklari' },
    { href: `/${btHizmetleri.slug}`, label: btHizmetleri.title },
    findNav(moreNav, '/sikca-sorulan-sorular'),
    findNav(mainNav, '/blog'),
]

// Left column social icons, legacy markup's exact order. These reuse the
// legacy `assets/images/*.png` icon files verbatim — each PNG has its
// bordered square frame baked into the image itself (confirmed by
// measuring the old live site: `.social img` computed border is `0px
// none`, so the visible box around every icon is part of the artwork, not
// CSS). Vimeo's old href pointed at an internal admin URL (not a public
// profile), so it stays local instead of polluting `siteConfig.socials`
// (used for the Organization JSON-LD `sameAs`).
const bottomSocialLinks = [
    {
        href: siteConfig.socials.facebook,
        key: 'facebook',
        src: '/assets/images/facebook.png',
    },
    {
        href: siteConfig.socials.twitter,
        key: 'twitter',
        src: '/assets/images/twitter.png',
    },
    {
        href: siteConfig.socials.instagram,
        key: 'instagram',
        src: '/assets/images/instagram.png',
    },
    {
        href: siteConfig.socials.linkedin,
        key: 'linkedin',
        src: '/assets/images/linkedin.png',
    },
    {
        href: siteConfig.socials.youtube,
        key: 'youtube',
        src: '/assets/images/youtube.png',
    },
    {
        href: siteConfig.socials.pinterest,
        key: 'pinterest',
        src: '/assets/images/pinterest.png',
    },
    {
        href: siteConfig.socials.behance,
        key: 'behance',
        src: '/assets/images/Be.png',
    },
    {
        href: 'https://vimeo.com/manage/videos',
        key: 'vimeo',
        src: '/assets/images/Vkontakte.png',
    },
] as const

const mapUrl = 'https://goo.gl/maps/htU6Lfu99LdfJNAD7'

export function Hero({ locale }: { locale: Locale }) {
    const [i, setI] = useState(0)
    const [showVideo, setShowVideo] = useState(false)

    useEffect(() => {
        const id = setInterval(
            () => setI(v => (v + 1) % heroQuotes.length),
            3800
        )
        return () => clearInterval(id)
    }, [])

    // Load the background video shortly after first paint so the priority poster
    // image is the LCP element and the video download doesn't compete with it.
    useEffect(() => {
        const id = window.setTimeout(() => setShowVideo(true), 500)
        return () => window.clearTimeout(id)
    }, [])

    const quote = heroQuotes[i]
    const [brand, rest] = heroTitle[locale].split('♥')

    return (
        <section
            className="bg-ink-950 relative flex min-h-screen flex-col overflow-hidden text-white"
            id="top">
            <Image
                fill
                priority
                alt=""
                className="pointer-events-none object-cover"
                fetchPriority="high"
                sizes="100vw"
                src={POSTER}
            />
            {showVideo && (
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                    preload="none">
                    <source src="/media/video/istanbul.mp4" type="video/mp4" />
                </video>
            )}
            <div className="bg-dots pointer-events-none absolute inset-0" />
            <div className="from-ink-950/70 via-ink-950/30 to-ink-950/80 pointer-events-none absolute inset-0 bg-gradient-to-b" />

            {/* Legacy hero text sits in `.uk-vertical-align{height:85%}` — centered
                within the TOP 85% of the viewport (≈42.5% line), not dead center, so
                the slogan reads higher up with the welcome-nav filling the last 15%. */}
            <div className="container-x relative z-10 flex h-[85vh] flex-col items-center justify-center px-4 text-center">
                <motion.h1
                    animate={{ opacity: 1, y: 0 }}
                    className="mx-auto inline-block border-b-0 text-[18px] leading-[30px] tracking-[2px] uppercase min-[600px]:border-b min-[600px]:border-white min-[600px]:text-base min-[600px]:leading-[42px]"
                    initial={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
                    {brand}
                    <span>♥</span>
                    {rest}
                </motion.h1>

                <div className="mt-8 flex min-h-[7rem] max-w-4xl flex-col items-center justify-center md:mt-10 md:min-h-[11rem]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={i}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            initial={{ opacity: 0 }}
                            transition={{ duration: 0.6, ease: 'easeInOut' }}>
                            <p className="text-2xl leading-tight text-white min-[600px]:text-[64px] min-[600px]:leading-[64px]">
                                {quote.text[locale]}
                            </p>
                            <span className="text-brand-gold mt-2 block text-[18px] min-[600px]:text-[32px] min-[600px]:leading-[64px]">
                                {`"${quote.author[locale]}"`}
                            </span>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            <nav
                aria-label="ACW İstanbul"
                className="absolute inset-x-0 bottom-[25px] z-10 max-[599px]:hidden">
                <ul className="mx-auto flex w-fit items-center gap-x-5">
                    {welcomeLinks.map(item => (
                        <li key={item.href}>
                            <Link
                                className="text-base leading-[25.6px] text-white/90 uppercase hover:text-white hover:underline"
                                href={item.href}>
                                {item.label[locale]}
                            </Link>
                        </li>
                    ))}
                </ul>
                <hr className="mt-2.5 border-white/60" />

                {/* Legacy nav.welcome bottom grid is full-bleed (uk-grid with no
                    uk-container) — social floats to the left edge (margin-left:15px)
                    and the location pin to the right edge, so NO max-width here. */}
                <div className="mt-3 grid grid-cols-4 items-center gap-4 px-[15px]">
                    <ul className="col-span-1 flex items-center gap-5">
                        {bottomSocialLinks.map(({ href, key, src }) => (
                            <li key={key}>
                                <a
                                    aria-label={key}
                                    className="block"
                                    href={href}
                                    rel="noopener noreferrer nofollow"
                                    target="_blank">
                                    <Image
                                        alt=""
                                        className="transition-transform hover:scale-110 hover:outline hover:outline-offset-1 hover:outline-[#ffe900]"
                                        height={20}
                                        src={src}
                                        width={20}
                                    />
                                </a>
                            </li>
                        ))}
                    </ul>

                    <ul className="col-span-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
                        {bottomMiddleLinks.map(item =>
                            item.modal ? (
                                <li key={item.href}>
                                    <button
                                        className="text-base text-white/90 uppercase hover:text-white hover:underline"
                                        data-modal={item.modal}
                                        type="button">
                                        {item.label[locale]}
                                    </button>
                                </li>
                            ) : item.external ? (
                                <li key={item.href}>
                                    <a
                                        href={item.href}
                                        rel="noopener noreferrer"
                                        target="_blank"
                                        className={cn(
                                            'text-base text-white/90 uppercase hover:text-white hover:underline',
                                            item.bold && 'font-bold'
                                        )}>
                                        {item.label[locale]}
                                    </a>
                                </li>
                            ) : (
                                <li key={item.href}>
                                    <Link
                                        className="text-base text-white/90 uppercase hover:text-white hover:underline"
                                        href={item.href}>
                                        {item.label[locale]}
                                    </Link>
                                </li>
                            )
                        )}
                    </ul>

                    <ul className="col-span-1 flex justify-end">
                        <li>
                            <a
                                aria-label="Location"
                                className="block"
                                href={mapUrl}
                                rel="noopener noreferrer nofollow"
                                target="_blank">
                                <Image
                                    alt=""
                                    className="transition-transform hover:scale-110 hover:outline hover:outline-offset-1 hover:outline-[#ffe900]"
                                    height={20}
                                    src="/assets/images/location.png"
                                    width={20}
                                />
                            </a>
                        </li>
                    </ul>
                </div>
            </nav>
        </section>
    )
}
