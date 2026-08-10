'use client'

import React, { useState } from 'react'

import { useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'

export default function SosyalMedyaYonetimiPage() {
    const t = useTranslations('SocialMedia.hero')
    const tImportance = useTranslations('SocialMedia')
    const tCommon = useTranslations('Common')
    const [activeTab, setActiveTab] = useState(0)

    const heroSlides = [
        {
            bgImage:
                'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1920&auto=format&fit=crop',
            description: t('description1'),
            id: '01',
            subtitleLine1: t('slide1Sub1'),
            subtitleLine2: t('slide1Sub2'),
            title: t('slide1Title'),
        },
        {
            bgImage:
                'https://images.unsplash.com/photo-1542744094-3a3124396d30?q=80&w=1920&auto=format&fit=crop',
            description: t('description2'),
            id: '02',
            subtitleLine1: t('slide2Sub1'),
            subtitleLine2: t('slide2Sub2'),
            title: t('slide2Title'),
        },
        {
            bgImage:
                'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1920&auto=format&fit=crop',
            description: t('description3'),
            id: '03',
            subtitleLine1: t('slide3Sub1'),
            subtitleLine2: t('slide3Sub2'),
            title: t('slide3Title'),
        },
        {
            bgImage:
                'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=1920&auto=format&fit=crop',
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
                        className="h-full w-full object-cover object-center brightness-75 transition-all duration-700 ease-in-out"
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
                        <h1 className="text-5xl font-extrabold tracking-tight text-white drop-shadow-md md:text-6xl">
                            {currentSlide.title}
                        </h1>

                        <div className="space-y-1 text-xl leading-snug font-medium drop-shadow md:text-2xl">
                            <div className="text-white">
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
                                href="https://facebook.com"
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
                                href="https://twitter.com"
                                rel="noopener noreferrer"
                                target="_blank">
                                <svg
                                    className="h-4 w-4 fill-current"
                                    viewBox="0 0 24 24">
                                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                                </svg>
                            </a>
                            <a
                                className="transition-colors hover:text-white"
                                href="https://youtube.com"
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
                                href="https://instagram.com"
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
                                href="https://linkedin.com"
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
                                href="https://whatsapp.com"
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

            {/* 2. SECTION: SOSYAL MEDYANIN ÖNEMİ */}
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

                <div className="bg-white px-6 py-20 md:px-16">
                    <div className="mx-auto max-w-7xl">
                        <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
                            <div className="relative flex flex-col items-center space-y-4 px-4 text-center lg:border-r lg:border-[#F2D065]/60">
                                <div className="flex h-20 w-20 items-center justify-center text-gray-900">
                                    <svg
                                        className="h-18 w-18"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <div className="space-y-1.5">
                                    <h4 className="text-base font-bold text-gray-900">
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

                            <div className="relative flex flex-col items-center space-y-4 px-4 text-center lg:border-r lg:border-[#F2D065]/60">
                                <div className="flex h-20 w-20 items-center justify-center text-gray-900">
                                    <svg
                                        className="h-18 w-18"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <div className="space-y-1.5">
                                    <h4 className="text-base font-bold text-gray-900">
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

                            <div className="relative flex flex-col items-center space-y-4 px-4 text-center lg:border-r lg:border-[#F2D065]/60">
                                <div className="flex h-20 w-20 items-center justify-center text-gray-900">
                                    <svg
                                        className="h-18 w-18"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <div className="space-y-1.5">
                                    <h4 className="text-base font-bold text-gray-900">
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

                            <div className="relative flex flex-col items-center space-y-4 px-4 text-center lg:border-r lg:border-[#F2D065]/60">
                                <div className="flex h-20 w-20 items-center justify-center text-gray-900">
                                    <svg
                                        className="h-18 w-18"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <div className="space-y-1.5">
                                    <h4 className="text-base font-bold text-gray-900">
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

                            <div className="relative flex flex-col items-center space-y-4 px-4 text-center">
                                <div className="flex h-20 w-20 items-center justify-center text-gray-900">
                                    <svg
                                        className="h-18 w-18"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.657 0 1.208.53 1.119 1.243z"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <div className="space-y-1.5">
                                    <h4 className="text-base font-bold text-gray-900">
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

            {/* 3. SECTION: 03.png (Neden ACW İstanbul & Sosyal Medya Hizmetlerimiz) */}
            <section className="mb-[20px] w-full bg-white px-6 py-7 font-sans text-gray-900 md:px-16">
                <div className="mx-auto max-w-7xl space-y-16">
                    {/* Üst Başlık Alanı */}
                    <div className="space-y-2 text-center">
                        <div className="flex items-center justify-center space-x-1.5 text-sm font-semibold tracking-wide text-gray-500 uppercase">
                            <span>Neden</span>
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

                    {/* 4'lü Yatay Kart Grid Yapısı */}
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {/* Kart 1 */}
                        <div className="flex items-center space-x-4">
                            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#F8F9FA] text-gray-900">
                                <svg
                                    className="h-14 w-14"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    viewBox="0 0 24 24">
                                    <path
                                        d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-5.007 0m5.007 0V5.25A2.25 2.25 0 0012.75 3h-1.5a2.25 2.25 0 00-2.25 2.25v10.5m5.007 0H9.497"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <circle cx="12" cy="8" r="3" />
                                </svg>
                            </div>
                            <div className="space-y-1">
                                <h4 className="text-sm font-bold text-gray-900 md:text-base">
                                    {tImportance('whyAcw.card1Title', {
                                        default: 'Marka Bütünlüğü',
                                    })}
                                </h4>
                                <p className="text-xs leading-relaxed text-gray-600">
                                    {tImportance('whyAcw.card1Desc', {
                                        default:
                                            'Tüm tasarımlarınızda tutarlı görsel dili ile güçlü bir marka oluşturuyoruz.',
                                    })}
                                </p>
                            </div>
                        </div>

                        {/* Kart 2 */}
                        <div className="flex items-center space-x-4">
                            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#F8F9FA] text-gray-900">
                                <svg
                                    className="h-14 w-14"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    viewBox="0 0 24 24">
                                    <path
                                        d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                            <div className="space-y-1">
                                <h4 className="text-sm font-bold text-gray-900 md:text-base">
                                    {tImportance('whyAcw.card2Title', {
                                        default: 'Profesyonel Görünüm',
                                    })}
                                </h4>
                                <p className="text-xs leading-relaxed text-gray-600">
                                    {tImportance('whyAcw.card2Desc', {
                                        default:
                                            'Kaliteli ve özgün tasarımlar ile markanızın güvenilirliğini artırır, fark edilir kılarız.',
                                    })}
                                </p>
                            </div>
                        </div>

                        {/* Kart 3 */}
                        <div className="flex items-center space-x-4">
                            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#F8F9FA] text-gray-900">
                                <svg
                                    className="h-14 w-14"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    viewBox="0 0 24 24">
                                    <path
                                        d="M3 8.25h18M3 15.75h12M12 4.5l4.5 3.75L12 12"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <circle cx="17.5" cy="15.5" r="3.5" />
                                    <path
                                        d="M17.5 13.5v2l1.5 1"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                            <div className="space-y-1">
                                <h4 className="text-sm font-bold text-gray-900 md:text-base">
                                    {tImportance('whyAcw.card3Title', {
                                        default: 'Hızlı Uygulama',
                                    })}
                                </h4>
                                <p className="text-xs leading-relaxed text-gray-600">
                                    {tImportance('whyAcw.card3Desc', {
                                        default:
                                            'Zamanında teslim, esnek çalışma ve hızlı geri bildirim ile iş süreçlerinizi destekleriz.',
                                    })}
                                </p>
                            </div>
                        </div>

                        {/* Kart 4 */}
                        <div className="flex items-center space-x-4">
                            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#F8F9FA] text-gray-900">
                                <svg
                                    className="h-14 w-14"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    viewBox="0 0 24 24">
                                    <rect
                                        height="7"
                                        rx="1"
                                        width="7"
                                        x="3"
                                        y="3"
                                    />
                                    <rect
                                        height="7"
                                        rx="1"
                                        width="7"
                                        x="14"
                                        y="3"
                                    />
                                    <rect
                                        height="7"
                                        rx="1"
                                        width="7"
                                        x="3"
                                        y="14"
                                    />
                                    <rect
                                        height="7"
                                        rx="1"
                                        width="7"
                                        x="14"
                                        y="14"
                                    />
                                </svg>
                            </div>
                            <div className="space-y-1">
                                <h4 className="text-sm font-bold text-gray-900 md:text-base">
                                    {tImportance('whyAcw.card4Title', {
                                        default: 'Çoklu Mecra Kullanımı',
                                    })}
                                </h4>
                                <p className="text-xs leading-relaxed text-gray-600">
                                    {tImportance('whyAcw.card4Desc', {
                                        default:
                                            'Dijital ve basılı tüm mecralarda uyumlu tasarımlar ile mesajınızı daha geniş kitlelere ulaştırınız.',
                                    })}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. SECTION - 2. KISIM: Sosyal Medya Hizmetlerimiz (6'lı Kartlar - 03.png) */}
            <section className="w-full bg-[#F2F4F5] px-6 py-18 font-sans text-gray-900 md:px-16">
                <div className="mx-auto max-w-[110rem] space-y-16">
                    {/* Üst Başlık Alanı */}
                    <div className="space-y-3 text-center">
                        <span className="text-sm font-semibold tracking-wide text-gray-500 uppercase">
                            {tImportance('services.subtitle', {
                                default: 'Hizmetlerimiz',
                            })}
                        </span>
                        <h2 className="text-3xl font-extrabold text-gray-900 md:text-5xl">
                            {tImportance('services.title', {
                                default: 'Sosyal Medya Hizmetlerimiz',
                            })}
                        </h2>
                    </div>

                    {/* Hizmetler Konteynerı (1680px üstü 6'lı grid, altı yatay kaydırmalı slider) */}
                    <div className="group relative">
                        <div
                            className="flex scrollbar-none gap-6 overflow-x-auto scroll-smooth pb-6 2xl:grid 2xl:grid-cols-6 2xl:overflow-visible 2xl:pb-0"
                            id="services-scroll-container">
                            {/* Hizmet 1: Sosyal Medya Stratejisi */}
                            <div className="flex w-[260px] shrink-0 flex-col items-center space-y-5 rounded-2xl bg-white p-8 text-center shadow-sm 2xl:w-auto">
                                <div className="flex h-16 w-16 items-center justify-center text-gray-900">
                                    <svg
                                        className="h-18 w-18"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-lg font-bold text-gray-900 md:text-xl">
                                        {tImportance('services.item1Title', {
                                            default: 'Sosyal Medya Stratejisi',
                                        })}
                                    </h4>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {tImportance('services.item1Desc', {
                                            default:
                                                'Markanız için hedeflere uygun strateji planları ve içerik yol haritaları oluşturuyoruz.',
                                        })}
                                    </p>
                                </div>
                            </div>

                            {/* Hizmet 2: İçerik Üretimi */}
                            <div className="flex w-[260px] shrink-0 flex-col items-center space-y-5 rounded-2xl bg-white p-8 text-center shadow-sm 2xl:w-auto">
                                <div className="flex h-16 w-16 items-center justify-center text-gray-900">
                                    <svg
                                        className="h-18 w-18"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-lg font-bold text-gray-900 md:text-xl">
                                        {tImportance('services.item2Title', {
                                            default: 'İçerik Üretimi',
                                        })}
                                    </h4>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {tImportance('services.item2Desc', {
                                            default:
                                                'Yaratıcı, özgün ve değer katan içerikler üreterek markanızı öne çıkarıyoruz.',
                                        })}
                                    </p>
                                </div>
                            </div>

                            {/* Hizmet 3: Sosyal Medya Tasarımı */}
                            <div className="flex w-[260px] shrink-0 flex-col items-center space-y-5 rounded-2xl bg-white p-8 text-center shadow-sm 2xl:w-auto">
                                <div className="flex h-16 w-16 items-center justify-center text-gray-900">
                                    <svg
                                        className="h-18 w-18"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-lg font-bold text-gray-900 md:text-xl">
                                        {tImportance('services.item3Title', {
                                            default: 'Sosyal Medya Tasarımı',
                                        })}
                                    </h4>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {tImportance('services.item3Desc', {
                                            default:
                                                'Gönderi, story, reklam görseli gibi tüm tasarımları markanıza özel hazırlıyoruz.',
                                        })}
                                    </p>
                                </div>
                            </div>

                            {/* Hizmet 4: Reklam Yönetimi */}
                            <div className="flex w-[260px] shrink-0 flex-col items-center space-y-5 rounded-2xl bg-white p-8 text-center shadow-sm 2xl:w-auto">
                                <div className="flex h-16 w-16 items-center justify-center text-gray-900">
                                    <svg
                                        className="h-18 w-18"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-lg font-bold text-gray-900 md:text-xl">
                                        {tImportance('services.item4Title', {
                                            default: 'Reklam Yönetimi',
                                        })}
                                    </h4>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {tImportance('services.item4Desc', {
                                            default:
                                                'Hedef odaklı reklam kampanyaları oluşturuyor, yönetiyor ve optimize ediyoruz.',
                                        })}
                                    </p>
                                </div>
                            </div>

                            {/* Hizmet 5: Topluluk Yönetimi */}
                            <div className="flex w-[260px] shrink-0 flex-col items-center space-y-5 rounded-2xl bg-white p-8 text-center shadow-sm 2xl:w-auto">
                                <div className="flex h-16 w-16 items-center justify-center text-gray-900">
                                    <svg
                                        className="h-18 w-18"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.657 0 1.208.53 1.119 1.243z"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-lg font-bold text-gray-900 md:text-xl">
                                        {tImportance('services.item5Title', {
                                            default: 'Topluluk Yönetimi',
                                        })}
                                    </h4>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {tImportance('services.item5Desc', {
                                            default:
                                                'Yorum, mesaj ve topluluk etkileşimlerini yöneterek bağlılık oluşturuyoruz.',
                                        })}
                                    </p>
                                </div>
                            </div>

                            {/* Hizmet 6: Raporlama & Analiz */}
                            <div className="flex w-[260px] shrink-0 flex-col items-center space-y-5 rounded-2xl bg-white p-8 text-center shadow-sm 2xl:w-auto">
                                <div className="flex h-16 w-16 items-center justify-center text-gray-900">
                                    <svg
                                        className="h-18 w-18"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-lg font-bold text-gray-900 md:text-xl">
                                        {tImportance('services.item6Title', {
                                            default: 'Raporlama & Analiz',
                                        })}
                                    </h4>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {tImportance('services.item6Desc', {
                                            default:
                                                'Performansı düzenli analiz eder, raporlar ve stratejileri sürekli iyileştiriyoruz.',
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

            {/* 4. SECTION: Tasarım Sürecimiz & Portfolyo Örnekleri (Sosyal Medya Uyumlu) */}
            <section className="mb-[-30px] w-full bg-white font-sans text-gray-900">
                {/* 1. Kısım: Siyah Arkaplanlı Tasarım Sürecimiz */}
                <div className="w-full overflow-hidden bg-[#141414] px-6 py-20 text-white md:px-16">
                    <div className="mx-auto max-w-7xl space-y-16">
                        {/* Başlık */}
                        <div className="text-center">
                            <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">
                                {tImportance('process.title', {
                                    default: 'Tasarım Sürecimiz',
                                })}
                            </h2>
                        </div>

                        {/* 5 Adımlı Süreç Akışı */}
                        <div className="relative">
                            {/* Arka Bağlantı Çizgisi (Desktop) */}
                            <div className="absolute top-[28px] right-[10%] left-[10%] z-0 hidden h-[2px] bg-[#fff] lg:block"></div>

                            <div className="relative z-10 grid grid-cols-1 gap-10 md:grid-cols-3 lg:grid-cols-5">
                                {/* Adım 1: Keşif */}
                                <div className="flex flex-col items-center space-y-4 text-center">
                                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#FFDE00] text-xl font-extrabold text-black shadow-lg">
                                        1
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center text-white">
                                        <svg
                                            className="h-20 w-20"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            viewBox="0 0 24 24">
                                            <path
                                                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-xl font-bold">
                                            {tImportance('process.step1Title', {
                                                default: 'Keşif',
                                            })}
                                        </h4>
                                        <p className="max-w-[200px] text-xs leading-relaxed text-gray-400">
                                            {tImportance('process.step1Desc', {
                                                default:
                                                    'Tüm tasarımlarınızda tutarlı görsel dili ile güçlü bir marka oluşturuyoruz.',
                                            })}
                                        </p>
                                    </div>
                                </div>

                                {/* Adım 2: Fikir */}
                                <div className="flex flex-col items-center space-y-4 text-center">
                                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#FFDE00] text-xl font-extrabold text-black shadow-lg">
                                        2
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center text-white">
                                        <svg
                                            className="h-20 w-20"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            viewBox="0 0 24 24">
                                            <path
                                                d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-xl font-bold">
                                            {tImportance('process.step2Title', {
                                                default: 'Fikir',
                                            })}
                                        </h4>
                                        <p className="max-w-[200px] text-xs leading-relaxed text-gray-400">
                                            {tImportance('process.step2Desc', {
                                                default:
                                                    'Tüm tasarımlarınızda tutarlı görsel dili ile güçlü bir marka oluşturuyoruz.',
                                            })}
                                        </p>
                                    </div>
                                </div>

                                {/* Adım 3: Tasarım */}
                                <div className="flex flex-col items-center space-y-4 text-center">
                                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#FFDE00] text-xl font-extrabold text-black shadow-lg">
                                        3
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center text-white">
                                        <svg
                                            className="h-20 w-20"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            viewBox="0 0 24 24">
                                            <path
                                                d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-5.043a15.994 15.994 0 011.622-3.395m0 0a3 3 0 015.78-1.128 2.25 2.25 0 012.4-2.245 4.5 4.5 0 01-8.4 2.245c0 .399.078.78.22 1.128m0 0a15.999 15.999 0 01-3.388 1.62m7.5-7.5l-3.75 3.75M16.5 10.5l3.75-3.75"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-xl font-bold">
                                            {tImportance('process.step3Title', {
                                                default: 'Tasarım',
                                            })}
                                        </h4>
                                        <p className="max-w-[200px] text-xs leading-relaxed text-gray-400">
                                            {tImportance('process.step3Desc', {
                                                default:
                                                    'Tüm tasarımlarınızda tutarlı görsel dili ile güçlü bir marka oluşturuyoruz.',
                                            })}
                                        </p>
                                    </div>
                                </div>

                                {/* Adım 4: Revizyon */}
                                <div className="flex flex-col items-center space-y-4 text-center">
                                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#FFDE00] text-xl font-extrabold text-black shadow-lg">
                                        4
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center text-white">
                                        <svg
                                            className="h-20 w-20"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            viewBox="0 0 24 24">
                                            <path
                                                d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12l-3-3m0 0l-3 3m3-3v6m-1.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-xl font-bold">
                                            {tImportance('process.step4Title', {
                                                default: 'Revizyon',
                                            })}
                                        </h4>
                                        <p className="max-w-[200px] text-xs leading-relaxed text-gray-400">
                                            {tImportance('process.step4Desc', {
                                                default:
                                                    'Tüm tasarımlarınızda tutarlı görsel dili ile güçlü bir marka oluşturuyoruz.',
                                            })}
                                        </p>
                                    </div>
                                </div>

                                {/* Adım 5: Teslim */}
                                <div className="flex flex-col items-center space-y-4 text-center">
                                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#FFDE00] text-xl font-extrabold text-black shadow-lg">
                                        5
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center text-white">
                                        <svg
                                            className="h-20 w-20"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            viewBox="0 0 24 24">
                                            <path
                                                d="M9 17.25v1.007a3 3 0 01-.875 2.122L7.5 21h9l-.625-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-xl font-bold">
                                            {tImportance('process.step5Title', {
                                                default: 'Teslim',
                                            })}
                                        </h4>
                                        <p className="max-w-[200px] text-xs leading-relaxed text-gray-400">
                                            {tImportance('process.step5Desc', {
                                                default:
                                                    'Tüm tasarımlarınızda tutarlı görsel dili ile güçlü bir marka oluşturuyoruz.',
                                            })}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Kısım: Beyaz Arkaplanlı Portfolyo Örnekleri (Keskin Köşeli Kartlar ve Büyük Ok İkonu) */}
                <div className="w-full bg-white px-6 py-14 md:px-16">
                    <div className="mx-auto max-w-7xl space-y-16">
                        <div className="mb-[30px] grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                            {/* Kart 1: Instagram Post Örnekleri */}
                            <Link
                                className="group flex flex-col overflow-hidden rounded-none border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md"
                                href="/referanslar">
                                <div className="h-48 w-full overflow-hidden bg-gray-100">
                                    <img
                                        alt="Instagram Post"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop"
                                    />
                                </div>
                                <div
                                    className="mt-auto flex items-center justify-between"
                                    style={{
                                        padding: 'calc(var(--spacing) * 3)',
                                    }}>
                                    <h4 className="text-sm font-bold text-gray-900">
                                        {tImportance('portfolio.item1', {
                                            default: 'Instagram Post Örnekleri',
                                        })}
                                    </h4>
                                    <svg
                                        className="h-5 w-5 shrink-0 text-gray-500 transition-colors group-hover:text-black"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M13 5l7 7-7 7M5 5l7 7-7 7"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                            </Link>

                            {/* Kart 2: Carousel Örnekleri */}
                            <Link
                                className="group flex flex-col overflow-hidden rounded-none border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md"
                                href="/referanslar">
                                <div className="h-48 w-full overflow-hidden bg-gray-100">
                                    <img
                                        alt="Carousel"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        src="https://images.unsplash.com/photo-1542744094-3a3124396d30?q=80&w=800&auto=format&fit=crop"
                                    />
                                </div>
                                <div
                                    className="mt-auto flex items-center justify-between"
                                    style={{
                                        padding: 'calc(var(--spacing) * 3)',
                                    }}>
                                    <h4 className="text-sm font-bold text-gray-900">
                                        {tImportance('portfolio.item2', {
                                            default: 'Carousel Örnekleri',
                                        })}
                                    </h4>
                                    <svg
                                        className="h-5 w-5 shrink-0 text-gray-500 transition-colors group-hover:text-black"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M13 5l7 7-7 7M5 5l7 7-7 7"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                            </Link>

                            {/* Kart 3: Story Tasarım Örnekleri */}
                            <Link
                                className="group flex flex-col overflow-hidden rounded-none border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md"
                                href="/referanslar">
                                <div className="h-48 w-full overflow-hidden bg-gray-100">
                                    <img
                                        alt="Story"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
                                    />
                                </div>
                                <div
                                    className="mt-auto flex items-center justify-between"
                                    style={{
                                        padding: 'calc(var(--spacing) * 3)',
                                    }}>
                                    <h4 className="text-sm font-bold text-gray-900">
                                        {tImportance('portfolio.item3', {
                                            default: 'Story Tasarım Örnekleri',
                                        })}
                                    </h4>
                                    <svg
                                        className="h-5 w-5 shrink-0 text-gray-500 transition-colors group-hover:text-black"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M13 5l7 7-7 7M5 5l7 7-7 7"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                            </Link>

                            {/* Kart 4: Reklam Görseli Örnekleri */}
                            <Link
                                className="group flex flex-col overflow-hidden rounded-none border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md"
                                href="/referanslar">
                                <div className="h-48 w-full overflow-hidden bg-gray-100">
                                    <img
                                        alt="Reklam Görseli"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        src="https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=800&auto=format&fit=crop"
                                    />
                                </div>
                                <div
                                    className="mt-auto flex items-center justify-between"
                                    style={{
                                        padding: 'calc(var(--spacing) * 3)',
                                    }}>
                                    <h4 className="text-sm font-bold text-gray-900">
                                        {tImportance('portfolio.item4', {
                                            default: 'Reklam Görseli Örnekleri',
                                        })}
                                    </h4>
                                    <svg
                                        className="h-5 w-5 shrink-0 text-gray-500 transition-colors group-hover:text-black"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M13 5l7 7-7 7M5 5l7 7-7 7"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                            </Link>

                            {/* Kart 5: Reels Kapak Örnekleri */}
                            <Link
                                className="group flex flex-col overflow-hidden rounded-none border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md"
                                href="/referanslar">
                                <div className="h-48 w-full overflow-hidden bg-gray-100">
                                    <img
                                        alt="Reels Kapak"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop"
                                    />
                                </div>
                                <div
                                    className="mt-auto flex items-center justify-between"
                                    style={{
                                        padding: 'calc(var(--spacing) * 3)',
                                    }}>
                                    <h4 className="text-sm font-bold text-gray-900">
                                        {tImportance('portfolio.item5', {
                                            default: 'Reels Kapak Örnekleri',
                                        })}
                                    </h4>
                                    <svg
                                        className="h-5 w-5 shrink-0 text-gray-500 transition-colors group-hover:text-black"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M13 5l7 7-7 7M5 5l7 7-7 7"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                            </Link>

                            {/* Kart 6: LinkedIn İçerik Örnekleri */}
                            <Link
                                className="group flex flex-col overflow-hidden rounded-none border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md"
                                href="/referanslar">
                                <div className="h-48 w-full overflow-hidden bg-gray-100">
                                    <img
                                        alt="LinkedIn"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        src="https://images.unsplash.com/photo-1542744094-3a3124396d30?q=80&w=800&auto=format&fit=crop"
                                    />
                                </div>
                                <div
                                    className="mt-auto flex items-center justify-between"
                                    style={{
                                        padding: 'calc(var(--spacing) * 3)',
                                    }}>
                                    <h4 className="text-sm font-bold text-gray-900">
                                        {tImportance('portfolio.item6', {
                                            default:
                                                'LinkedIn İçerik Örnekleri',
                                        })}
                                    </h4>
                                    <svg
                                        className="h-5 w-5 shrink-0 text-gray-500 transition-colors group-hover:text-black"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M13 5l7 7-7 7M5 5l7 7-7 7"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                            </Link>

                            {/* Kart 7: Kampanya Duyuru Örnekleri */}
                            <Link
                                className="group flex flex-col overflow-hidden rounded-none border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md"
                                href="/referanslar">
                                <div className="h-48 w-full overflow-hidden bg-gray-100">
                                    <img
                                        alt="Kampanya Duyuru"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
                                    />
                                </div>
                                <div
                                    className="mt-auto flex items-center justify-between"
                                    style={{
                                        padding: 'calc(var(--spacing) * 3)',
                                    }}>
                                    <h4 className="text-sm font-bold text-gray-900">
                                        {tImportance('portfolio.item7', {
                                            default:
                                                'Kampanya Duyuru Örnekleri',
                                        })}
                                    </h4>
                                    <svg
                                        className="h-5 w-5 shrink-0 text-gray-500 transition-colors group-hover:text-black"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M13 5l7 7-7 7M5 5l7 7-7 7"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                            </Link>

                            {/* Kart 8: Sosyal Medya Tasarım Setleri */}
                            <Link
                                className="group flex flex-col overflow-hidden rounded-none border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md"
                                href="/referanslar">
                                <div className="h-48 w-full overflow-hidden bg-gray-100">
                                    <img
                                        alt="Sosyal Medya Tasarım Setleri"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        src="https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=800&auto=format&fit=crop"
                                    />
                                </div>
                                <div
                                    className="mt-auto flex items-center justify-between"
                                    style={{
                                        padding: 'calc(var(--spacing) * 3)',
                                    }}>
                                    <h4 className="text-sm font-bold text-gray-900">
                                        {tImportance('portfolio.item8', {
                                            default:
                                                'Sosyal Medya Tasarım Setleri',
                                        })}
                                    </h4>
                                    <svg
                                        className="h-5 w-5 shrink-0 text-gray-500 transition-colors group-hover:text-black"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M13 5l7 7-7 7M5 5l7 7-7 7"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                            </Link>
                        </div>

                        {/* En Alttaki Buton */}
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
                </div>
            </section>

            {/* 5. SECTION: Global CTA / İletişim ve Teklif Banner Alanı */}
            <section className="w-full border-t border-gray-100 bg-white px-6 py-6 font-sans text-gray-900 md:px-16">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 lg:flex-row">
                    {/* Sol Bölüm: Sarı Çizgi, Kalın Başlık ve Dikey Çizgili Açıklama */}
                    <div className="flex w-full flex-col items-start gap-6 md:flex-row md:items-center lg:w-auto">
                        {/* Sol Sarı Dikine Çizgi + İki Satır Başlık */}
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

                        {/* İnce Dikey Ayırıcı Çizgi (Desktop) */}
                        <div className="mx-4 hidden h-14 w-[1px] bg-gray-200 xl:block"></div>

                        {/* Açıklama Metni */}
                        <p className="max-w-xs text-xs leading-relaxed text-gray-600 md:text-sm">
                            {tCommon('ctaSection.description', {
                                default:
                                    'Yaratıcı ve etkili tasarımlar ile markanızı en iyi şekilde yansıtmanıza yardımcı olalım.',
                            })}
                        </p>
                    </div>

                    {/* Sağ Bölüm: Sarı Buton, Telefon ve E-posta */}
                    <div className="flex w-full flex-col items-start justify-end gap-8 sm:flex-row sm:items-center lg:w-auto">
                        {/* Teklif Al Butonu */}
                        <Button
                            className="w-full cursor-pointer rounded-none bg-[#FFDE00] px-8 py-4 text-center text-sm font-bold text-black shadow-sm transition-all hover:bg-[#e6c800] sm:w-auto"
                            data-modal="teklif-al">
                            {tCommon('ctaSection.btnText', {
                                default: 'Teklif Al',
                            })}
                        </Button>

                        {/* İletişim Bilgileri (T. ve M.) */}
                        <div className="flex flex-col items-start gap-4 text-sm text-gray-900 sm:flex-row sm:items-center sm:gap-6 lg:flex-col xl:flex-row">
                            {/* Telefon */}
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

                            {/* E-posta */}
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
