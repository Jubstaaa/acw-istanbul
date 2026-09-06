'use client'

import React, { useState } from 'react'

import { useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'

export default function AdsSeoPage() {
    const t = useTranslations('AdsSeo.hero')
    const tImportance = useTranslations('AdsSeo')
    const tCommon = useTranslations('Common')
    const [activeTab, setActiveTab] = useState(0)

    const [activeImage, setActiveImage] = useState<{
        src: string
        title: string
    } | null>(null)

    // Reklam ve SEO Portföy Örnekleri (8 Adet)
    const portfolioItems = [
        {
            alt: 'Meta Reklam Örnekleri',
            default: 'Meta Reklam Örnekleri',
            key: 'portfolio.item1',
            src: 'https://fra1.digitaloceanspaces.com/acw/media/meta-reklam-calismalarimiz.png',
        },
        {
            alt: 'Google Ads Kampanyaları',
            default: 'Google Ads Kampanyaları',
            key: 'portfolio.item2',
            src: 'https://fra1.digitaloceanspaces.com/acw/media/google-ads-calismalarimiz.png',
        },
        {
            alt: 'SEO Sayfa Örnekleri',
            default: 'SEO Sayfa Örnekleri',
            key: 'portfolio.item3',
            src: 'https://fra1.digitaloceanspaces.com/acw/media/google-seo-calismalarimiz.png',
        },
        {
            alt: 'Landing Page Örnekleri',
            default: 'Landing Page Örnekleri',
            key: 'portfolio.item4',
            src: 'https://fra1.digitaloceanspaces.com/acw/media/landing-page-ornekleri-calismalarimiz.png',
        },
        {
            alt: 'Raporlama Panelleri',
            default: 'Raporlama Panelleri',
            key: 'portfolio.item5',
            src: 'https://fra1.digitaloceanspaces.com/acw/media/raporlama-paneli-calismalarimiz.png',
        },
        {
            alt: 'Dönüşüm Odaklı Kampanyalar',
            default: 'Dönüşüm Odaklı Kampanyalar',
            key: 'portfolio.item6',
            src: 'https://fra1.digitaloceanspaces.com/acw/media/kampanya-calismalarimiz.png',
        },
        {
            alt: 'Anahtar Kelime Çalışmaları',
            default: 'Anahtar Kelime Çalışmaları',
            key: 'portfolio.item7',
            src: 'https://fra1.digitaloceanspaces.com/acw/media/anahtar-kelimeler-calismalarimiz.png',
        },
        {
            alt: 'Performans Dashboardları',
            default: 'Performans Dashboardları',
            key: 'portfolio.item8',
            src: 'https://fra1.digitaloceanspaces.com/acw/media/dashboard-calismalarimiz.png',
        },
    ]

    const heroSlides = [
        {
            bgImage:
                'https://fra1.digitaloceanspaces.com/acw/media/meta-ads.png',
            description: t('description1'),
            id: '01',
            subtitleLine1: t('slide1Sub1'),
            subtitleLine2: t('slide1Sub2'),
            title: t('slide1Title'),
        },
        {
            bgImage:
                'https://fra1.digitaloceanspaces.com/acw/media/meta-ads.png',
            description: t('description2'),
            id: '02',
            subtitleLine1: t('slide2Sub1'),
            subtitleLine2: t('slide2Sub2'),
            title: t('slide2Title'),
        },
        {
            bgImage:
                'https://fra1.digitaloceanspaces.com/acw/media/meta-ads.png',
            description: t('description3'),
            id: '03',
            subtitleLine1: t('slide3Sub1'),
            subtitleLine2: t('slide3Sub2'),
            title: t('slide3Title'),
        },
        {
            bgImage:
                'https://fra1.digitaloceanspaces.com/acw/media/meta-ads.png',
            description: t('description4'),
            id: '04',
            subtitleLine1: t('slide4Sub1'),
            subtitleLine2: t('slide4Sub2'),
            title: t('slide4Title'),
        },
    ]

    const currentSlide = heroSlides[activeTab]

    return (
        <main className="w-full bg-white font-sans text-gray-900">
            {/* 1. SECTION: HERO */}
            <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-32 pb-20 md:px-16">
                <div className="absolute inset-0 z-0">
                    <img
                        alt="Background"
                        className="h-full w-full object-cover object-center brightness-[20%] transition-all duration-700 ease-in-out md:brightness-[40%]"
                        src={currentSlide.bgImage}
                    />
                </div>

                <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 md:grid-cols-12">
                    <div className="hidden flex-col space-y-6 text-sm font-semibold select-none md:col-span-1 md:flex">
                        {heroSlides.map((slide, index) => {
                            const isActive = activeTab === index
                            return (
                                <div
                                    key={slide.id}
                                    className="group flex cursor-pointer items-center space-x-3"
                                    onClick={() => setActiveTab(index)}>
                                    {isActive ? (
                                        <div className="flex items-center space-x-2">
                                            <span className="h-[1.5px] w-6 bg-white"></span>
                                            <span className="font-bold text-white">
                                                {slide.id}
                                            </span>
                                        </div>
                                    ) : (
                                        <span className="pl-8 text-gray-500 transition-colors group-hover:text-gray-300">
                                            {slide.id}
                                        </span>
                                    )}
                                </div>
                            )
                        })}
                    </div>

                    <div className="space-y-6 transition-all duration-300 md:col-span-8">
                        <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow-md md:text-5xl lg:text-6xl">
                            {currentSlide.title}
                        </h1>

                        <div className="space-y-1 text-xl leading-snug font-medium drop-shadow md:text-2xl">
                            <div className="text-[#FFDE00]">
                                {currentSlide.subtitleLine1}
                            </div>
                            <div className="text-[#FFDE00]">
                                {currentSlide.subtitleLine2}
                            </div>
                        </div>

                        <p className="max-w-xl text-sm leading-relaxed whitespace-pre-line text-gray-300 drop-shadow md:text-base">
                            {currentSlide.description}
                        </p>
                        <div className="flex flex-wrap gap-4 pt-3">
                            <Button
                                className="cursor-pointer rounded bg-[#FFDE00] px-8 py-3.5 text-sm font-bold text-black shadow-md transition-all hover:bg-[#e6c800]"
                                data-modal="teklif-al">
                                {t('btnQuote')}
                            </Button>

                            <Link href="/referanslar">
                                <Button
                                    className="cursor-pointer rounded border-white/40 bg-transparent px-8 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-black"
                                    variant="outline">
                                    {t('btnPortfolio')}
                                </Button>
                            </Link>
                        </div>

                        <div className="flex items-center space-x-6 pt-10 text-gray-400">
                            <a
                                className="transition-colors hover:text-white"
                                href="https://www.facebook.com/acwistanbul"
                                rel="noopener noreferrer"
                                target="_blank">
                                <svg
                                    className="h-4 w-4 fill-current"
                                    viewBox="0 0 24 24">
                                    <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.37 14.5 5 15.5 5H18V0h-3.808C10.59 0 9 1.581 9 4.615V8z" />
                                </svg>
                            </a>
                            <a
                                className="transition-colors hover:text-white"
                                href="https://x.com/acwistanbul"
                                rel="noopener noreferrer"
                                target="_blank">
                                <svg
                                    className="h-4 w-4 fill-current"
                                    viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817-5.966 6.817H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
                                </svg>
                            </a>
                            <a
                                className="transition-colors hover:text-white"
                                href="https://www.youtube.com/channel/UCLX7uF7CBQyblR5yl9E0Wnw"
                                rel="noopener noreferrer"
                                target="_blank">
                                <svg
                                    className="h-4 w-4 fill-current"
                                    viewBox="0 0 24 24">
                                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                </svg>
                            </a>
                            <a
                                className="transition-colors hover:text-white"
                                href="https://www.instagram.com/acwistanbull/"
                                rel="noopener noreferrer"
                                target="_blank">
                                <svg
                                    className="h-4 w-4 fill-current"
                                    viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                </svg>
                            </a>
                            <a
                                className="transition-colors hover:text-white"
                                href="https://www.linkedin.com/in/acw-istanbul-reklam-ajansi-5b201b123/"
                                rel="noopener noreferrer"
                                target="_blank">
                                <svg
                                    className="h-4 w-4 fill-current"
                                    viewBox="0 0 24 24">
                                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                </svg>
                            </a>
                            <a
                                className="transition-colors hover:text-white"
                                href="https://wa.me/905326453380"
                                rel="noopener noreferrer"
                                target="_blank">
                                <svg
                                    className="h-4 w-4 fill-current"
                                    viewBox="0 0 24 24">
                                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. SECTION: DİJİTAL REKLAM VE SEO'NUN ÖNEMİ */}
            <section className="text-gray-900">
                <div className="bg-[#F2F4F5] px-6 py-20 md:px-16">
                    <div className="mx-auto max-w-7xl">
                        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                            <div className="space-y-8 lg:col-span-7">
                                <div className="space-y-4">
                                    <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
                                        {tImportance(
                                            'importanceSection.mainTitle'
                                        )}
                                    </h2>
                                    <p className="text-sm leading-relaxed text-gray-600 md:text-base">
                                        {tImportance(
                                            'importanceSection.mainDesc'
                                        )}
                                    </p>
                                </div>
                                <div className="space-y-4 pt-2">
                                    <h3 className="text-2xl font-bold text-gray-900 md:text-3xl">
                                        {tImportance(
                                            'importanceSection.subTitle'
                                        )}
                                    </h3>
                                    <p className="text-sm leading-relaxed text-gray-600 md:text-base">
                                        {tImportance(
                                            'importanceSection.subDesc'
                                        )}
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col justify-center space-y-6 lg:col-span-5 lg:border-l lg:border-gray-300 lg:pl-12">
                                <div>
                                    <svg
                                        className="h-12 w-14 fill-current text-[#FFDE00]"
                                        viewBox="0 0 52 42">
                                        <path d="M0 24.5C0 10.97 10.08 0 23.61 0v8.92c-8.15 0-13.62 5.56-14.69 11.23H23.61V42H0V24.5zm28.39 0C28.39 10.97 38.47 0 52 0v8.92c-8.15 0-13.62 5.56-14.69 11.23H52V42H28.39V24.5z" />
                                    </svg>
                                </div>
                                <blockquote className="max-w-md text-xl leading-snug font-normal text-gray-800 md:text-2xl">
                                    {tImportance('importanceSection.quote')}
                                </blockquote>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 5'li Avantaj Kartları (Markanızı Büyüten Avantajlarımız) */}
                <div className="bg-white px-6 py-20 md:px-16">
                    <div className="mx-auto max-w-7xl space-y-12">
                        <div className="text-center">
                            <h3 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
                                {tImportance(
                                    'importanceSection.sectionTopTitle',
                                    {
                                        default:
                                            'Markanızı Büyüten Avantajlarımız',
                                    }
                                )}
                            </h3>
                        </div>

                        <div className="relative grid grid-cols-1 items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
                            {/* Kart 1 */}
                            <div className="relative flex flex-col items-center justify-between space-y-4 px-4 text-center lg:border-r lg:border-[#F2D065]/60">
                                <div className="flex h-20 w-20 shrink-0 items-center justify-center text-gray-900">
                                    <svg
                                        className="h-18 w-18"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <div className="flex flex-grow flex-col justify-start space-y-1.5">
                                    <h4 className="flex min-h-[48px] items-center justify-center text-base font-bold text-gray-900">
                                        {tImportance(
                                            'importanceSection.card1Title'
                                        )}
                                    </h4>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {tImportance(
                                            'importanceSection.card1Desc'
                                        )}
                                    </p>
                                </div>
                            </div>

                            {/* Kart 2 */}
                            <div className="relative flex flex-col items-center justify-between space-y-4 px-4 text-center lg:border-r lg:border-[#F2D065]/60">
                                <div className="flex h-20 w-20 shrink-0 items-center justify-center text-gray-900">
                                    <svg
                                        className="h-18 w-18"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <div className="flex flex-grow flex-col justify-start space-y-1.5">
                                    <h4 className="flex min-h-[48px] items-center justify-center text-base font-bold text-gray-900">
                                        {tImportance(
                                            'importanceSection.card2Title'
                                        )}
                                    </h4>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {tImportance(
                                            'importanceSection.card2Desc'
                                        )}
                                    </p>
                                </div>
                            </div>

                            {/* Kart 3 */}
                            <div className="relative flex flex-col items-center justify-between space-y-4 px-4 text-center lg:border-r lg:border-[#F2D065]/60">
                                <div className="flex h-20 w-20 shrink-0 items-center justify-center text-gray-900">
                                    <svg
                                        className="h-18 w-18"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M13 10V3L4 14h7v7l9-11h-7z"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <div className="flex flex-grow flex-col justify-start space-y-1.5">
                                    <h4 className="flex min-h-[48px] items-center justify-center text-base font-bold text-gray-900">
                                        {tImportance(
                                            'importanceSection.card3Title'
                                        )}
                                    </h4>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {tImportance(
                                            'importanceSection.card3Desc'
                                        )}
                                    </p>
                                </div>
                            </div>

                            {/* Kart 4 */}
                            <div className="relative flex flex-col items-center justify-between space-y-4 px-4 text-center lg:border-r lg:border-[#F2D065]/60">
                                <div className="flex h-20 w-20 shrink-0 items-center justify-center text-gray-900">
                                    <svg
                                        className="h-18 w-18"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        viewBox="0 0 24 24">
                                        <circle
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="1.2"
                                        />
                                        <circle
                                            cx="12"
                                            cy="12"
                                            r="6"
                                            stroke="currentColor"
                                            strokeWidth="1.2"
                                        />
                                        <circle
                                            cx="12"
                                            cy="12"
                                            r="2"
                                            stroke="currentColor"
                                            strokeWidth="1.2"
                                        />
                                    </svg>
                                </div>
                                <div className="flex flex-grow flex-col justify-start space-y-1.5">
                                    <h4 className="flex min-h-[48px] items-center justify-center text-base font-bold text-gray-900">
                                        {tImportance(
                                            'importanceSection.card4Title'
                                        )}
                                    </h4>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {tImportance(
                                            'importanceSection.card4Desc'
                                        )}
                                    </p>
                                </div>
                            </div>

                            {/* Kart 5 */}
                            <div className="relative flex flex-col items-center justify-between space-y-4 px-4 text-center">
                                <div className="flex h-20 w-20 shrink-0 items-center justify-center text-gray-900">
                                    <svg
                                        className="h-18 w-18"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <div className="flex flex-grow flex-col justify-start space-y-1.5">
                                    <h4 className="flex min-h-[48px] items-center justify-center text-base font-bold text-gray-900">
                                        {tImportance(
                                            'importanceSection.card5Title'
                                        )}
                                    </h4>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {tImportance(
                                            'importanceSection.card5Desc'
                                        )}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. SECTION: NEDEN ACW İSTANBUL (5'li Kart Yapısı) */}
            <section className="w-full bg-white px-6 py-10 font-sans text-gray-900 md:px-16">
                <div className="mx-auto max-w-7xl space-y-16">
                    <div className="space-y-2 text-center">
                        <div className="flex items-center justify-center space-x-1.5 text-sm font-semibold tracking-wide text-gray-500 uppercase">
                            <span className="font-bold text-[#FFDE00]">
                                {tCommon('ctaSection.why', {
                                    default: 'Neden',
                                })}
                            </span>
                            <span className="font-bold text-[#FFDE00]">
                                ACW İstanbul
                            </span>
                        </div>
                        <h2 className="text-3xl font-extrabold text-gray-900 md:text-5xl">
                            {tImportance('whyAcw.title', {
                                default: 'Markanıza Nasıl Değer Katıyoruz?',
                            })}
                        </h2>
                    </div>

                    {/* 5'li grid sistemine güncellendi */}
                    <div className="grid grid-cols-1 items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-5">
                        <div className="flex items-start space-x-4">
                            <div className="flex h-20 w-20 shrink-0 items-center justify-center bg-[#F4F6F8] p-[5px] text-gray-900 sm:h-[65px] sm:w-[65px]">
                                <img
                                    alt=""
                                    className="h-full w-full object-contain"
                                    src="https://fra1.digitaloceanspaces.com/acw/media/section3-icon-1.png"
                                />
                            </div>
                            <div className="flex flex-grow flex-col justify-start space-y-1">
                                <h4 className="flex min-h-[48px] items-center text-sm font-bold text-gray-900 md:text-base">
                                    {tImportance('whyAcw.card1Title', {
                                        default: 'Stratejik Medya Planlama',
                                    })}
                                </h4>
                                <p className="text-xs leading-relaxed text-gray-600">
                                    {tImportance('whyAcw.card1Desc', {
                                        default:
                                            'Hedeflerinize uygun bütçe ve kanal stratejileri ile maksimum performans sağlar.',
                                    })}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="flex h-20 w-20 shrink-0 items-center justify-center bg-[#F4F6F8] p-[5px] text-gray-900 sm:h-[65px] sm:w-[65px]">
                                <img
                                    alt=""
                                    className="h-full w-full object-contain"
                                    src="https://fra1.digitaloceanspaces.com/acw/media/section3-icon-2.png"
                                />
                            </div>
                            <div className="flex flex-grow flex-col justify-start space-y-1">
                                <h4 className="flex min-h-[48px] items-center text-sm font-bold text-gray-900 md:text-base">
                                    {tImportance('whyAcw.card2Title', {
                                        default: 'Kampanya Optimizasyonu',
                                    })}
                                </h4>
                                <p className="text-xs leading-relaxed text-gray-600">
                                    {tImportance('whyAcw.card2Desc', {
                                        default:
                                            'Sürekli test, analiz ve optimizasyonla reklam performansını en üst seviyeye çıkarırız.',
                                    })}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="flex h-20 w-20 shrink-0 items-center justify-center bg-[#F4F6F8] p-[5px] text-gray-900 sm:h-[65px] sm:w-[65px]">
                                <img
                                    alt=""
                                    className="h-full w-full object-contain"
                                    src="https://fra1.digitaloceanspaces.com/acw/media/section3-icon-3.png"
                                />
                            </div>
                            <div className="flex flex-grow flex-col justify-start space-y-1">
                                <h4 className="flex min-h-[48px] items-center text-sm font-bold text-gray-900 md:text-base">
                                    {tImportance('whyAcw.card3Title', {
                                        default: 'Anahtar Kelime Stratejisi',
                                    })}
                                </h4>
                                <p className="text-xs leading-relaxed text-gray-600">
                                    {tImportance('whyAcw.card3Desc', {
                                        default:
                                            'Doğru anahtar kelimelerle arama görünürlüğünüzü artırır, nitelikli trafik getiririz.',
                                    })}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="flex h-20 w-20 shrink-0 items-center justify-center bg-[#F4F6F8] p-[5px] text-gray-900 sm:h-[65px] sm:w-[65px]">
                                <img
                                    alt=""
                                    className="h-full w-full object-contain"
                                    src="https://fra1.digitaloceanspaces.com/acw/media/section3-icon-4.png"
                                />
                            </div>
                            <div className="flex flex-grow flex-col justify-start space-y-1">
                                <h4 className="flex min-h-[48px] items-center text-sm font-bold text-gray-900 md:text-base">
                                    {tImportance('whyAcw.card4Title', {
                                        default: 'Landing Page Uyumu',
                                    })}
                                </h4>
                                <p className="text-xs leading-relaxed text-gray-600">
                                    {tImportance('whyAcw.card4Desc', {
                                        default:
                                            "Reklam ve SEO trafiğini dönüşüme çevirecek yüksek performanslı landing page'ler tasarlarız.",
                                    })}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="flex h-20 w-20 shrink-0 items-center justify-center bg-[#F4F6F8] p-[5px] text-gray-900 sm:h-[65px] sm:w-[65px]">
                                <img
                                    alt=""
                                    className="h-full w-full object-contain"
                                    src="https://fra1.digitaloceanspaces.com/acw/media/section3-icon-10.png"
                                />
                            </div>
                            <div className="flex flex-grow flex-col justify-start space-y-1">
                                <h4 className="flex min-h-[48px] items-center text-sm font-bold text-gray-900 md:text-base">
                                    {tImportance('whyAcw.card5Title', {
                                        default:
                                            'Raporlama ve Sürekli İyileştirme',
                                    })}
                                </h4>
                                <p className="text-xs leading-relaxed text-gray-600">
                                    {tImportance('whyAcw.card5Desc', {
                                        default:
                                            'Detaylı raporlarla süreci şeffaf yönetir, sürekli iyileştirerek daha iyi sonuçlar elde ederiz.',
                                    })}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* HİZMETLERİMİZ (6'lı Kartlar) */}
            <section className="w-full bg-[#F2F4F5] px-6 py-18 font-sans text-gray-900 md:px-16">
                <div className="mx-auto max-w-[110rem] space-y-16">
                    <div className="space-y-3 text-center">
                        <span className="text-sm font-semibold tracking-wide text-[#FFDE00] uppercase">
                            {tImportance('services.subtitle', {
                                default: 'HİZMETLERİMİZ',
                            })}
                        </span>
                        <h2 className="text-3xl font-extrabold text-gray-900 md:text-5xl">
                            {tImportance('services.title', {
                                default:
                                    'Meta, Google Ads ve SEO Hizmetlerimiz',
                            })}
                        </h2>
                        <p className="pt-1 text-xs leading-relaxed text-gray-600 md:text-sm">
                            {tImportance('services.description', {
                                default:
                                    'Markanızı büyütmek için uçtan uca dijital reklam ve seo çözümleri.',
                            })}
                        </p>
                    </div>

                    <div className="group relative">
                        <div
                            className="flex scrollbar-none gap-6 overflow-x-auto scroll-smooth pb-6 2xl:grid 2xl:grid-cols-6 2xl:overflow-visible 2xl:pb-0"
                            id="services-scroll-container">
                            <div className="flex w-[260px] shrink-0 flex-col items-center justify-between space-y-5 rounded-2xl bg-white p-8 text-center shadow-sm 2xl:w-auto">
                                <div className="flex h-16 w-16 shrink-0 items-center justify-center text-gray-900 sm:h-[70px] sm:w-[70px]">
                                    <img
                                        alt=""
                                        className="h-full w-full object-contain"
                                        src="https://fra1.digitaloceanspaces.com/acw/media/section3-icon-5.png"
                                    />
                                </div>
                                <div className="flex flex-grow flex-col justify-start space-y-2">
                                    <h4 className="flex min-h-[56px] items-center justify-center text-lg font-bold text-gray-900 md:text-xl">
                                        {tImportance('services.item1Title', {
                                            default: 'Meta Reklam Yönetimi',
                                        })}
                                    </h4>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {tImportance('services.item1Desc', {
                                            default:
                                                'Facebook & Instagram reklam kampanyalarınızı hedef odaklı planlar, yönetir ve optimize ederiz.',
                                        })}
                                    </p>
                                </div>
                            </div>

                            <div className="flex w-[260px] shrink-0 flex-col items-center justify-between space-y-5 rounded-2xl bg-white p-8 text-center shadow-sm 2xl:w-auto">
                                <div className="flex h-16 w-16 shrink-0 items-center justify-center text-gray-900 sm:h-[70px] sm:w-[70px]">
                                    <img
                                        alt=""
                                        className="h-full w-full object-contain"
                                        src="https://fra1.digitaloceanspaces.com/acw/media/section3-icon-6.png"
                                    />
                                </div>
                                <div className="flex flex-grow flex-col justify-start space-y-2">
                                    <h4 className="flex min-h-[56px] items-center justify-center text-lg font-bold text-gray-900 md:text-xl">
                                        {tImportance('services.item2Title', {
                                            default: 'Google Ads Yönetimi',
                                        })}
                                    </h4>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {tImportance('services.item2Desc', {
                                            default:
                                                'Google Ads kampanyalarınızı veriyle ölçer, şeffaf raporlarla performansı en yüksek seviyeye çıkarırız.',
                                        })}
                                    </p>
                                </div>
                            </div>

                            <div className="flex w-[260px] shrink-0 flex-col items-center justify-between space-y-5 rounded-2xl bg-white p-8 text-center shadow-sm 2xl:w-auto">
                                <div className="flex h-16 w-16 shrink-0 items-center justify-center text-gray-900 sm:h-[70px] sm:w-[70px]">
                                    <img
                                        alt=""
                                        className="h-full w-full object-contain"
                                        src="https://fra1.digitaloceanspaces.com/acw/media/section3-icon-7.png"
                                    />
                                </div>
                                <div className="flex flex-grow flex-col justify-start space-y-2">
                                    <h4 className="flex min-h-[56px] items-center justify-center text-lg font-bold text-gray-900 md:text-xl">
                                        {tImportance('services.item3Title', {
                                            default: 'SEO Analizi',
                                        })}
                                    </h4>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {tImportance('services.item3Desc', {
                                            default:
                                                'Teknik SEO, site içi ve site dışı analizlerle sitenizin arama performansını artırırız.',
                                        })}
                                    </p>
                                </div>
                            </div>

                            <div className="flex w-[260px] shrink-0 flex-col items-center justify-between space-y-5 rounded-2xl bg-white p-8 text-center shadow-sm 2xl:w-auto">
                                <div className="flex h-16 w-16 shrink-0 items-center justify-center text-gray-900 sm:h-[70px] sm:w-[70px]">
                                    <img
                                        alt=""
                                        className="h-full w-full object-contain"
                                        src="https://fra1.digitaloceanspaces.com/acw/media/section3-icon-8.png"
                                    />
                                </div>
                                <div className="flex flex-grow flex-col justify-start space-y-2">
                                    <h4 className="flex min-h-[56px] items-center justify-center text-lg font-bold text-gray-900 md:text-xl">
                                        {tImportance('services.item4Title', {
                                            default:
                                                'Anahtar Kelime Stratejisi',
                                        })}
                                    </h4>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {tImportance('services.item4Desc', {
                                            default:
                                                'Sektörünüz için doğru anahtar kelimeleri belirler, içerik ve SEO stratejinizi oluştururuz.',
                                        })}
                                    </p>
                                </div>
                            </div>

                            <div className="flex w-[260px] shrink-0 flex-col items-center justify-between space-y-5 rounded-2xl bg-white p-8 text-center shadow-sm 2xl:w-auto">
                                <div className="flex h-16 w-16 shrink-0 items-center justify-center text-gray-900 sm:h-[70px] sm:w-[70px]">
                                    <img
                                        alt=""
                                        className="h-full w-full object-contain"
                                        src="https://fra1.digitaloceanspaces.com/acw/media/section3-icon-9.png"
                                    />
                                </div>
                                <div className="flex flex-grow flex-col justify-start space-y-2">
                                    <h4 className="flex min-h-[56px] items-center justify-center text-lg font-bold text-gray-900 md:text-xl">
                                        {tImportance('services.item5Title', {
                                            default: 'Dönüşüm Optimizasyonu',
                                        })}
                                    </h4>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {tImportance('services.item5Desc', {
                                            default:
                                                'Landing page ve CRO çalışmalarıyla dönüşüm oranlarınızı artırır, satışlarınızı büyütürüz.',
                                        })}
                                    </p>
                                </div>
                            </div>

                            <div className="flex w-[260px] shrink-0 flex-col items-center justify-between space-y-5 rounded-2xl bg-white p-8 text-center shadow-sm 2xl:w-auto">
                                <div className="flex h-16 w-16 shrink-0 items-center justify-center text-gray-900 sm:h-[70px] sm:w-[70px]">
                                    <img
                                        alt=""
                                        className="h-full w-full object-contain"
                                        src="https://fra1.digitaloceanspaces.com/acw/media/section3-icon-10.png"
                                    />
                                </div>
                                <div className="flex flex-grow flex-col justify-start space-y-2">
                                    <h4 className="flex min-h-[56px] items-center justify-center text-lg font-bold text-gray-900 md:text-xl">
                                        {tImportance('services.item6Title', {
                                            default: 'Raporlama & Analiz',
                                        })}
                                    </h4>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {tImportance('services.item6Desc', {
                                            default:
                                                'Kampanyalarınızı sürekli şeffaf yönetir, raporlar, veriye dayalı kararlarla sürekli iyileştiririz.',
                                        })}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Kaydırma Butonları */}
                        <div className="mt-6 flex items-center justify-center gap-4 2xl:hidden">
                            <button
                                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-gray-800 shadow-md transition-all hover:bg-gray-100"
                                onClick={() => {
                                    const container = document.getElementById(
                                        'services-scroll-container'
                                    )
                                    if (container)
                                        container.scrollBy({
                                            behavior: 'smooth',
                                            left: -280,
                                        })
                                }}>
                                <svg
                                    className="h-5 w-5"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path
                                        d="M15.75 19.5L8.25 12l7.5-7.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </button>
                            <button
                                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-gray-800 shadow-md transition-all hover:bg-gray-100"
                                onClick={() => {
                                    const container = document.getElementById(
                                        'services-scroll-container'
                                    )
                                    if (container)
                                        container.scrollBy({
                                            behavior: 'smooth',
                                            left: 280,
                                        })
                                }}>
                                <svg
                                    className="h-5 w-5"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path
                                        d="M8.25 4.5l7.5 7.5-7.5 7.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. SECTION: PROJE SÜRECİMİZ & PORTFOLYO */}
            <section className="mb-[-30px] w-full bg-white font-sans text-gray-900">
                <div className="w-full overflow-hidden bg-[#141414] px-6 py-20 text-white md:px-16">
                    <div className="mx-auto max-w-7xl space-y-16">
                        <div className="space-y-2 text-center">
                            <span className="text-sm font-semibold tracking-wide text-[#FFDE00] uppercase">
                                {tImportance('process.sectionTopTitle', {
                                    default: 'SÜRECİMİZ',
                                })}
                            </span>
                            <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">
                                {tImportance('process.title', {
                                    default: '5 Adımda Başarıya Ulaşıyoruz',
                                })}
                            </h2>
                            <p className="pt-1 text-xs leading-relaxed text-gray-400 md:text-sm">
                                {tImportance('process.subtitle', {
                                    default:
                                        'Strateji, uygulama ve analiz ile ölçülebilir sonuçlar elde ediyoruz.',
                                })}
                            </p>
                        </div>

                        <div className="relative">
                            <div className="absolute top-[28px] right-[10%] left-[10%] z-0 hidden h-[2px] bg-[#fff] lg:block"></div>

                            <div className="relative z-10 grid grid-cols-1 gap-10 md:grid-cols-3 lg:grid-cols-5">
                                <div className="flex flex-col items-center space-y-4 text-center">
                                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#FFDE00] text-xl font-extrabold text-black shadow-lg">
                                        1
                                    </div>
                                    <div className="flex h-14 w-14 items-center justify-center text-white sm:h-[70px] sm:w-[70px]">
                                        <img
                                            alt=""
                                            className="h-full w-full object-contain"
                                            src="https://fra1.digitaloceanspaces.com/acw/media/section4-icon-1.png"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-xl font-bold">
                                            {tImportance('process.step1Title', {
                                                default: 'Analiz',
                                            })}
                                        </h4>
                                        <p className="max-w-[200px] text-xs leading-relaxed text-gray-300">
                                            {tImportance('process.step1Desc', {
                                                default:
                                                    'Markanızı, rakiplerinizi ve hedef kitlenizi analiz eder, fırsatları belirleriz.',
                                            })}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-col items-center space-y-4 text-center">
                                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#FFDE00] text-xl font-extrabold text-black shadow-lg">
                                        2
                                    </div>
                                    <div className="flex h-14 w-14 items-center justify-center text-white sm:h-[70px] sm:w-[70px]">
                                        <img
                                            alt=""
                                            className="h-full w-full object-contain"
                                            src="https://fra1.digitaloceanspaces.com/acw/media/section4-icon-2.png"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-xl font-bold">
                                            {tImportance('process.step2Title', {
                                                default: 'Strateji',
                                            })}
                                        </h4>
                                        <p className="max-w-[200px] text-xs leading-relaxed text-gray-300">
                                            {tImportance('process.step2Desc', {
                                                default:
                                                    'Reklam ve SEO stratejinizi belirler, medya planınızı ve yol haritasını oluştururuz.',
                                            })}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-col items-center space-y-4 text-center">
                                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#FFDE00] text-xl font-extrabold text-black shadow-lg">
                                        3
                                    </div>
                                    <div className="flex h-14 w-14 items-center justify-center text-white sm:h-[70px] sm:w-[70px]">
                                        <img
                                            alt=""
                                            className="h-full w-full object-contain"
                                            src="https://fra1.digitaloceanspaces.com/acw/media/section4-icon-3.png"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-xl font-bold">
                                            {tImportance('process.step3Title', {
                                                default: 'Kurulum',
                                            })}
                                        </h4>
                                        <p className="max-w-[200px] text-xs leading-relaxed text-gray-300">
                                            {tImportance('process.step3Desc', {
                                                default:
                                                    'Reklam hesapları, etiketleme, dönüşüm ayarları ve SEO altyapınızı kurarız.',
                                            })}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-col items-center space-y-4 text-center">
                                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#FFDE00] text-xl font-extrabold text-black shadow-lg">
                                        4
                                    </div>
                                    <div className="flex h-14 w-14 items-center justify-center text-white sm:h-[70px] sm:w-[70px]">
                                        <img
                                            alt=""
                                            className="h-full w-full object-contain"
                                            src="https://fra1.digitaloceanspaces.com/acw/media/section4-icon-4.png"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-xl font-bold">
                                            {tImportance('process.step4Title', {
                                                default: 'Optimizasyon',
                                            })}
                                        </h4>
                                        <p className="max-w-[200px] text-xs leading-relaxed text-gray-300">
                                            {tImportance('process.step4Desc', {
                                                default:
                                                    'Kampanyalarınızı sürekli test eder, optimize eder ve performansı artırırız.',
                                            })}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-col items-center space-y-4 text-center">
                                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#FFDE00] text-xl font-extrabold text-black shadow-lg">
                                        5
                                    </div>
                                    <div className="flex h-14 w-14 items-center justify-center text-white sm:h-[70px] sm:w-[70px]">
                                        <img
                                            alt=""
                                            className="h-full w-full object-contain"
                                            src="https://fra1.digitaloceanspaces.com/acw/media/section4-icon-5.png"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-xl font-bold">
                                            {tImportance('process.step5Title', {
                                                default: 'Raporlama',
                                            })}
                                        </h4>
                                        <p className="max-w-[200px] text-xs leading-relaxed text-gray-300">
                                            {tImportance('process.step5Desc', {
                                                default:
                                                    'Detaylı raporlarla sonuçları paylaşır, süreci şeffaf ve verimli şekilde yönetiriz.',
                                            })}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Portfolyo Örnekleri Grid */}
                <div className="w-full bg-white px-6 py-14 font-sans text-gray-900 md:px-16">
                    <div className="mx-auto max-w-7xl space-y-16">
                        <div className="space-y-2 text-center">
                            <span className="text-sm font-semibold tracking-wide text-[#FFDE00] uppercase">
                                {tImportance('portfolio.sectionTopTitle', {
                                    default: 'ÇALIŞMALARIMIZ',
                                })}
                            </span>
                            <h2 className="text-3xl font-extrabold text-gray-900 md:text-5xl">
                                {tImportance('portfolio.title', {
                                    default:
                                        'Seçilmiş Reklam ve SEO Çalışmalarımız',
                                })}
                            </h2>
                            <p className="text-xs leading-relaxed text-gray-600 md:text-sm">
                                {tImportance('portfolio.subtitle', {
                                    default:
                                        'Başarıya ulaştırdığımız projelerden örnekler.',
                                })}
                            </p>
                        </div>

                        <div className="mb-[30px] grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                            {portfolioItems.map((item, index) => (
                                <div
                                    key={index}
                                    className="group flex cursor-pointer flex-col overflow-hidden rounded-none border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md"
                                    onClick={() =>
                                        setActiveImage({
                                            src: item.src,
                                            title: tImportance(item.key, {
                                                default: item.default,
                                            }),
                                        })
                                    }>
                                    <div className="h-48 w-full overflow-hidden bg-gray-100">
                                        <img
                                            alt={item.alt}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            src={item.src}
                                        />
                                    </div>
                                    <div
                                        className="mt-auto flex items-center justify-between"
                                        style={{
                                            padding: 'calc(var(--spacing) * 3)',
                                        }}>
                                        <h4 className="text-sm font-bold text-gray-900">
                                            {tImportance(item.key, {
                                                default: item.default,
                                            })}
                                        </h4>
                                        <span className="text-sm font-bold tracking-tighter text-gray-400 transition-colors group-hover:text-black">
                                            &gt;&gt;
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-center pt-2">
                            <Link href="/referanslar">
                                <Button
                                    className="cursor-pointer rounded-lg border-gray-300 px-10 py-4 text-sm font-bold text-gray-900 shadow-sm transition-all hover:bg-black hover:text-white"
                                    variant="outline">
                                    {tImportance('portfolio.btnAll', {
                                        default:
                                            'Tüm Çalışmalarımızı İnceleyin',
                                    })}
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Lightbox Modal (En Önde) */}
                    {activeImage && (
                        <div
                            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
                            onClick={() => setActiveImage(null)}>
                            <div
                                className="relative flex max-h-[90vh] max-w-5xl flex-col items-center overflow-hidden rounded-2xl bg-white p-4 shadow-2xl"
                                onClick={e => e.stopPropagation()}>
                                <button
                                    className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/50 text-white transition-all hover:bg-black"
                                    onClick={() => setActiveImage(null)}>
                                    ✕
                                </button>
                                <img
                                    alt="Büyük Görsel"
                                    className="mb-4 max-h-[75vh] w-auto max-w-full rounded-xl object-contain"
                                    src={activeImage.src}
                                />
                                <h3 className="text-center text-lg font-bold text-gray-900">
                                    {activeImage.title}
                                </h3>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* 5. SECTION: GLOBAL CTA */}
            <section className="w-full border-t border-gray-100 bg-white px-6 py-6 font-sans text-gray-900 md:px-16">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 lg:flex-row">
                    <div className="flex w-full flex-col items-start gap-6 md:flex-row md:items-center lg:w-auto">
                        <div className="flex items-center space-x-5">
                            <div className="h-16 w-1.5 shrink-0 bg-[#FFDE00]"></div>
                            <h3 className="text-2xl leading-tight font-extrabold tracking-tight text-gray-900 md:text-3xl">
                                {tCommon('ctaSection.titleLine1', {
                                    default: 'Markanızı birlikte',
                                })}
                                <br />
                                {tCommon('ctaSection.titleLine2', {
                                    default: 'daha ileri taşıyalım.',
                                })}
                            </h3>
                        </div>

                        <div className="mx-4 hidden h-14 w-[1px] bg-gray-200 xl:block"></div>

                        <p className="max-w-xs text-xs leading-relaxed text-gray-600 md:text-sm">
                            {tCommon('ctaSection.description', {
                                default:
                                    'Yaratıcı ve etkili tasarımlar ile markanızı en iyi şekilde yansıtmanıza yardımcı olalım.',
                            })}
                        </p>
                    </div>

                    <div className="flex w-full flex-col items-start justify-end gap-8 sm:flex-row sm:items-center lg:w-auto">
                        <Button
                            className="w-full cursor-pointer rounded-none bg-[#FFDE00] px-8 py-4 text-center text-sm font-bold text-black shadow-sm transition-all hover:bg-[#e6c800] sm:w-auto"
                            data-modal="teklif-al">
                            {tCommon('ctaSection.btnText', {
                                default: 'Teklif Al',
                            })}
                        </Button>

                        <div className="flex flex-col items-start gap-4 text-sm text-gray-900 sm:flex-row sm:items-center sm:gap-6 lg:flex-col xl:flex-row">
                            <div className="flex items-center space-x-2">
                                <span className="font-bold text-black">T.</span>
                                <a
                                    className="font-medium text-gray-700 hover:underline"
                                    href="tel:+902122160119">
                                    {tCommon('ctaSection.phone', {
                                        default: '+90 212 216 0119',
                                    })}
                                </a>
                            </div>

                            <div className="flex items-center space-x-2">
                                <span className="font-bold text-black">M.</span>
                                <a
                                    className="font-medium text-gray-700 hover:underline"
                                    href="mailto:acw@acwistanbul.com">
                                    {tCommon('ctaSection.email', {
                                        default: 'acw@acwistanbul.com',
                                    })}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
