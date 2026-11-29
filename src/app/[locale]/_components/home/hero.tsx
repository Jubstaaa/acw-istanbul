'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useLocale } from 'next-intl'
import Image from 'next/image'
import { useEffect, useState } from 'react'

import type { NavItem } from '@/content/site-config'
import type { Locale } from '@/i18n/routing'
import type { SiteSettings } from '@/lib/cms/cms'

import { heroQuotes, heroTitle } from '@/content/site-config'
import {
    findNav,
    homeLink,
    mainNav,
    moreNav,
    presentationPdf,
    services,
} from '@/content/site-config'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

interface HeroBottomLink extends NavItem {
    bold?: boolean
    external?: boolean
    modal?: string
}

const HERO_POSTER =
    'https://acw.fra1.cdn.digitaloceanspaces.com/static/media/video/istanbul-reklam-ajanslari.webp'

const welcomeLinks: NavItem[] = [
    homeLink,
    findNav(mainNav, '/ekip'),
    findNav(mainNav, '/hakkimizda'),
    findNav(mainNav, '/neler-yapiyoruz'),
    findNav(mainNav, '/referanslar'),
    findNav(mainNav, '/iletisim'),
]

const btHizmetleri = services.find(s => s.slug === 'bt-hizmetleri')
if (!btHizmetleri) throw new Error('services has no bt-hizmetleri entry')

const bottomMiddleLinks: HeroBottomLink[] = [
    { ...presentationPdf, bold: true, external: true },
    findNav(moreNav, '/insan-kaynaklari'),
    { href: `/${btHizmetleri.slug}`, label: btHizmetleri.title },
    findNav(moreNav, '/sikca-sorulan-sorular'),
    findNav(mainNav, '/blog'),
]

interface HeroProps {
    mapUrl: string
    socials: SiteSettings['socials']
}

export function Hero({ mapUrl, socials }: HeroProps) {
    const locale = useLocale() as Locale
    const [i, setI] = useState(0)
    const [showVideo, setShowVideo] = useState(false)

    useEffect(() => {
        const id = setInterval(() => {
            setI(v => (v + 1) % heroQuotes.length)
        }, 3800)
        return () => {
            clearInterval(id)
        }
    }, [])

    useEffect(() => {
        const id = window.setTimeout(() => {
            setShowVideo(true)
        }, 500)
        return () => {
            window.clearTimeout(id)
        }
    }, [])

    const quote = heroQuotes[i]
    if (!quote) return null
    const [brand, rest] = heroTitle[locale].split('♥')

    return (
        <section
            className="bg-ink-950 relative flex min-h-screen flex-col overflow-hidden text-white"
            id="top">
            <Image
                alt=""
                className="pointer-events-none object-cover"
                fetchPriority="high"
                fill
                priority
                sizes="100vw"
                src={HERO_POSTER}
            />
            {showVideo && (
                <video
                    autoPlay
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                    loop
                    muted
                    playsInline
                    preload="none">
                    <source
                        src="https://acw.fra1.cdn.digitaloceanspaces.com/static/media/video/istanbul.mp4"
                        type="video/mp4"
                    />
                </video>
            )}
            <div className="bg-dots pointer-events-none absolute inset-0" />
            <div className="from-ink-950/70 via-ink-950/30 to-ink-950/80 pointer-events-none absolute inset-0 bg-gradient-to-b" />

            <div className="relative z-10 container flex h-[85vh] flex-col items-center justify-center px-4 text-center">
                <motion.h1
                    animate={{ opacity: 1, y: 0 }}
                    className="mx-auto inline-block border-b-0 text-[18px] leading-[30px] tracking-[2px] uppercase min-[600px]:border-b min-[600px]:border-white min-[600px]:text-base min-[600px]:leading-[42px]"
                    initial={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
                    {brand}

                    {rest}
                </motion.h1>
                <p className="pt-[10px] text-sm leading-relaxed text-gray-300 md:text-base">
                    {locale === 'tr' ? (
                        <>
                            Sosyal medya, Google & Meta Ads, SEO, web, kreatif
                            tasarım ve prodüksiyonu
                            <br />
                            tek strateji, tek ekip altında yönetiyoruz.
                        </>
                    ) : (
                        <>
                            We manage social media, Google & Meta Ads, SEO, web,
                            creative design and production
                            <br />
                            under a single strategy and team.
                        </>
                    )}
                </p>
                <div className="mt-8 flex min-h-[7rem] max-w-4xl flex-col items-center justify-center md:mt-10 md:min-h-[11rem]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            initial={{ opacity: 0 }}
                            key={i}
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

                <div className="mt-3 grid grid-cols-4 items-center gap-4 px-[15px]">
                    <ul className="col-span-1 flex items-center gap-5">
                        {socials.map(social => (
                            <li key={social.label}>
                                <a
                                    aria-label={social.label}
                                    className="block"
                                    href={social.url}
                                    rel="noopener noreferrer nofollow"
                                    target="_blank">
                                    {social.icon && (
                                        <Image
                                            alt={social.label}
                                            className="hover:outline-brand transition-transform hover:scale-110 hover:outline hover:outline-offset-1"
                                            height={20}
                                            src={social.icon}
                                            width={20}
                                        />
                                    )}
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
                                        className={cn(
                                            'text-base text-white/90 uppercase hover:text-white hover:underline',
                                            item.bold && 'font-bold'
                                        )}
                                        href={item.href}
                                        rel="noopener noreferrer"
                                        target="_blank">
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
                                    className="hover:outline-brand transition-transform hover:scale-110 hover:outline hover:outline-offset-1"
                                    height={20}
                                    src="https://acw.fra1.cdn.digitaloceanspaces.com/static/assets/images/location.webp"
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
