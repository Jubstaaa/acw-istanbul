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

const btHizmetleri = services.find((s) => s.slug === 'bt-hizmetleri')!

// Middle column of the legacy bottom `nav.welcome` grid (SUNUM KATALOĞU →
// İNSAN KAYNAKLARI → BT HİZMETLERİ → S.S.S. → BLOG).
const bottomMiddleLinks: (NavItem & { external?: boolean; modal?: string; bold?: boolean })[] = [
    { ...presentationPdf, external: true, bold: true },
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
    { key: 'facebook', href: siteConfig.socials.facebook, src: '/assets/images/facebook.png' },
    { key: 'twitter', href: siteConfig.socials.twitter, src: '/assets/images/twitter.png' },
    { key: 'instagram', href: siteConfig.socials.instagram, src: '/assets/images/instagram.png' },
    { key: 'linkedin', href: siteConfig.socials.linkedin, src: '/assets/images/linkedin.png' },
    { key: 'youtube', href: siteConfig.socials.youtube, src: '/assets/images/youtube.png' },
    { key: 'pinterest', href: siteConfig.socials.pinterest, src: '/assets/images/pinterest.png' },
    { key: 'behance', href: siteConfig.socials.behance, src: '/assets/images/Be.png' },
    { key: 'vimeo', href: 'https://vimeo.com/manage/videos', src: '/assets/images/Vkontakte.png' },
] as const

const mapUrl = 'https://goo.gl/maps/htU6Lfu99LdfJNAD7'

export function Hero({ locale }: { locale: Locale }) {
    const [i, setI] = useState(0)
    const [showVideo, setShowVideo] = useState(false)

    useEffect(() => {
        const id = setInterval(() => setI((v) => (v + 1) % heroQuotes.length), 3800)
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
            id="top"
            className="bg-ink-950 relative flex min-h-screen flex-col overflow-hidden text-white"
        >
            <Image
                src={POSTER}
                alt=""
                fill
                priority
                fetchPriority="high"
                sizes="100vw"
                className="pointer-events-none object-cover"
            />
            {showVideo && (
                <video
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="none"
                >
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
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="mx-auto inline-block border-b-0 text-[18px] leading-[30px] tracking-[2px] uppercase min-[600px]:border-b min-[600px]:border-white min-[600px]:text-base min-[600px]:leading-[42px]"
                >
                    {brand}
                    <span>♥</span>
                    {rest}
                </motion.h1>

                <div className="mt-8 flex min-h-[7rem] max-w-4xl flex-col items-center justify-center md:mt-10 md:min-h-[11rem]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={i}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.6, ease: 'easeInOut' }}
                        >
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

            <nav aria-label="ACW İstanbul" className="absolute inset-x-0 bottom-[25px] z-10 max-[599px]:hidden">
                <ul className="mx-auto flex w-fit items-center gap-x-5">
                    {welcomeLinks.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className="text-base leading-[25.6px] text-white/90 uppercase hover:text-white hover:underline"
                            >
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
                        {bottomSocialLinks.map(({ key, href, src }) => (
                            <li key={key}>
                                <a href={href} target="_blank" rel="noopener noreferrer nofollow" aria-label={key} className="block">
                                    <Image
                                        src={src}
                                        alt=""
                                        width={20}
                                        height={20}
                                        className="transition-transform hover:scale-110 hover:outline hover:outline-offset-1 hover:outline-[#feec00]"
                                    />
                                </a>
                            </li>
                        ))}
                    </ul>

                    <ul className="col-span-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
                        {bottomMiddleLinks.map((item) =>
                            item.modal ? (
                                <li key={item.href}>
                                    <button
                                        type="button"
                                        data-modal={item.modal}
                                        className="text-base text-white/90 uppercase hover:text-white hover:underline"
                                    >
                                        {item.label[locale]}
                                    </button>
                                </li>
                            ) : item.external ? (
                                <li key={item.href}>
                                    <a
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={cn(
                                            'text-base text-white/90 uppercase hover:text-white hover:underline',
                                            item.bold && 'font-bold'
                                        )}
                                    >
                                        {item.label[locale]}
                                    </a>
                                </li>
                            ) : (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-base text-white/90 uppercase hover:text-white hover:underline"
                                    >
                                        {item.label[locale]}
                                    </Link>
                                </li>
                            )
                        )}
                    </ul>

                    <ul className="col-span-1 flex justify-end">
                        <li>
                            <a href={mapUrl} target="_blank" rel="noopener noreferrer nofollow" aria-label="Location" className="block">
                                <Image
                                    src="/assets/images/location.png"
                                    alt=""
                                    width={20}
                                    height={20}
                                    className="transition-transform hover:scale-110 hover:outline hover:outline-offset-1 hover:outline-[#feec00]"
                                />
                            </a>
                        </li>
                    </ul>
                </div>
            </nav>
        </section>
    )
}
