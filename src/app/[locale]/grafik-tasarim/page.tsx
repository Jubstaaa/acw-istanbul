'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';

export default function GrafikTasarimPage() {
    const t = useTranslations('GraphicDesign.hero');
    const tImportance = useTranslations('GraphicDesign');
    const tCommon = useTranslations('Common');
    const [activeTab, setActiveTab] = useState(0);

    const heroSlides = [
        {
            id: '01',
            title: t('slide1Title'),
            subtitleLine1: t('slide1Sub1'),
            subtitleLine2: t('slide1Sub2'),
            description: t('description1'),
            bgImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1920&auto=format&fit=crop',
        },
        {
            id: '02',
            title: t('slide2Title'),
            subtitleLine1: t('slide2Sub1'),
            subtitleLine2: t('slide2Sub2'),
            description: t('description2'),
            bgImage: 'https://images.unsplash.com/photo-1542744094-3a3124396d30?q=80&w=1920&auto=format&fit=crop',
        },
        {
            id: '03',
            title: t('slide3Title'),
            subtitleLine1: t('slide3Sub1'),
            subtitleLine2: t('slide3Sub2'),
            description: t('description3'),
            bgImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1920&auto=format&fit=crop',
        },
        {
            id: '04',
            title: t('slide4Title'),
            subtitleLine1: t('slide4Sub1'),
            subtitleLine2: t('slide4Sub2'),
            description: t('description4'),
            bgImage: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=1920&auto=format&fit=crop',
        }
    ];

    const currentSlide = heroSlides[activeTab];

    return (
        <main className="w-full bg-white text-gray-900 font-sans">
            
            {/* 1. SECTION: HERO */}
            <section className="relative min-h-screen flex items-center px-6 md:px-16 overflow-hidden pt-32 pb-20">
                <div className="absolute inset-0 z-0">
                    <img 
                        src={currentSlide.bgImage} 
                        alt="Background" 
                        className="w-full h-full object-cover object-center transition-all duration-700 ease-in-out brightness-75"
                    />
                </div>

                <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
                    
                    <div className="hidden md:flex md:col-span-1 flex-col space-y-6 text-sm font-semibold select-none">
                        {heroSlides.map((slide, index) => {
                            const isActive = activeTab === index;
                            return (
                                <div 
                                    key={slide.id} 
                                    onClick={() => setActiveTab(index)}
                                    className="flex items-center space-x-3 cursor-pointer group"
                                >
                                    {isActive ? (
                                        <div className="flex items-center space-x-2">
                                            <span className="w-6 h-[1.5px] bg-white"></span>
                                            <span className="text-white font-bold">{slide.id}</span>
                                        </div>
                                    ) : (
                                        <span className="pl-8 text-gray-500 group-hover:text-gray-300 transition-colors">
                                            {slide.id}
                                        </span>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <div className="md:col-span-8 space-y-6 transition-all duration-300">
                        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white drop-shadow-md">
                            {currentSlide.title}
                        </h1>
                        
                        <div className="text-xl md:text-2xl font-medium leading-snug drop-shadow space-y-1">
                            <div className="text-white">{currentSlide.subtitleLine1}</div>
                            <div className="text-[#FFDE00]">{currentSlide.subtitleLine2}</div>
                        </div>

                        <p className="text-gray-300 text-sm md:text-base leading-relaxed whitespace-pre-line max-w-xl drop-shadow">
                            {currentSlide.description}
                        </p>
                        <div className="flex flex-wrap gap-4 pt-3">
                            <Button 
                                data-modal="teklif-al"
                                className="bg-[#FFDE00] text-black hover:bg-[#e6c800] px-8 py-3.5 rounded font-bold transition-all shadow-md text-sm cursor-pointer"
                            >
                                {t('btnQuote')}
                            </Button>
                            
                            <Link href="/referanslar">
                                <Button variant="outline" className="border-white/40 text-white hover:bg-white hover:text-black px-8 py-3.5 rounded font-bold transition-all text-sm bg-transparent backdrop-blur-sm cursor-pointer">
                                    {t('btnPortfolio')}
                                </Button>
                            </Link>
                        </div>

                        <div className="flex items-center space-x-6 pt-10 text-gray-400">
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.37 14.5 5 15.5 5H18V0h-3.808C10.59 0 9 1.581 9 4.615V8z"/></svg>
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                            </a>
                            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                            </a>
                            <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                            </a>
                        </div>
                    </div>

                </div>
            </section>

            {/* 2. SECTION: GRAFİK TASARIMIN ÖNEMİ */}
            <section className="py-20 px-6 md:px-16 bg-[#F2F4F5] text-gray-900">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
                    
                    <div className="lg:col-span-7 space-y-4 flex flex-col justify-center">
                        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900">
                            {tImportance('importance.mainTitle')}
                        </h2>
                        <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                            {tImportance('importance.mainDesc')}
                        </p>
                        
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 pt-4">
                            {tImportance('importance.subTitle')}
                        </h3>
                        <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                            {tImportance('importance.subDesc')}
                        </p>
                    </div>

                    <div className="lg:col-span-5 lg:border-l lg:border-gray-300 lg:pl-12 flex flex-col justify-center space-y-4">
                        <div>
                            <svg className="w-14 h-12 text-[#E2EA2B] fill-current" viewBox="0 0 52 42">
                                <path d="M0 24.5C0 10.97 10.08 0 23.61 0v8.92c-8.15 0-13.62 5.56-14.69 11.23H23.61V42H0V24.5zm28.39 0C28.39 10.97 38.47 0 52 0v8.92c-8.15 0-13.62 5.56-14.69 11.23H52V42H28.39V24.5z" />
                            </svg>
                        </div>
                        
                        <blockquote className="text-xl md:text-2xl font-normal text-gray-800 leading-snug max-w-md">
                            {tImportance('importance.quote')}
                        </blockquote>
                    </div>

                </div>
            </section>

{/* 3. SECTION: MARKANIZI GELECEĞE TAŞIYORUZ! */}
<section className="py-20 px-6 md:px-16 bg-white text-gray-900">
    <div className="max-w-7xl mx-auto">
        
        {/* ===== ÜST SATIR: Sol (Başlık + Kart) | Sağ (2 Kart Alt Alta) ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-8">
            
            {/* --- SOL SÜTUN --- */}
            <div className="space-y-6">
                {/* Başlık */}
                <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                    {tImportance('future.title')}
                </h2>

                {/* Kart 1: Marka Kimliği ve Güven - Kalkan/Onay İkonu */}
                <div className="flex items-start space-x-5">
                    <div className="p-3.5 bg-[#F4F6F8] rounded-xl text-gray-900 shrink-0">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/>
                        </svg>
                    </div>
                    <div className="space-y-1.5">
                        <h4 className="text-lg md:text-xl font-bold text-gray-900">{tImportance('future.card1Title')}</h4>
                        <p className="text-gray-600 text-xs md:text-sm leading-relaxed">{tImportance('future.card1Desc')}</p>
                    </div>
                </div>
            </div>

            {/* --- SAĞ SÜTUN (2 Kart Alt Alta) --- */}
            <div className="flex flex-col gap-6">
                
                {/* Kart 2: Rekabette Fark Yaratmak - Kupa İkonu */}
                <div className="flex items-start space-x-5">
                    <div className="p-3.5 bg-[#F4F6F8] rounded-xl text-gray-900 shrink-0">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-5.007 0m5.007 0V5.25A2.25 2.25 0 0012.75 3h-1.5a2.25 2.25 0 00-2.25 2.25v10.5m5.007 0H9.497"/>
                        </svg>
                    </div>
                    <div className="space-y-1.5">
                        <h4 className="text-lg md:text-xl font-bold text-gray-900">{tImportance('future.card2Title')}</h4>
                        <p className="text-gray-600 text-xs md:text-sm leading-relaxed">{tImportance('future.card2Desc')}</p>
                    </div>
                </div>

                {/* Kart 4: Satışlara ve Büyümeye Katkı - Büyüme Grafiği İkonu */}
                <div className="flex items-start space-x-5">
                    <div className="p-3.5 bg-[#F4F6F8] rounded-xl text-gray-900 shrink-0">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"/>
                        </svg>
                    </div>
                    <div className="space-y-1.5">
                        <h4 className="text-lg md:text-xl font-bold text-gray-900">{tImportance('future.card4Title')}</h4>
                        <p className="text-gray-600 text-xs md:text-sm leading-relaxed">{tImportance('future.card4Desc')}</p>
                    </div>
                </div>
                
            </div>

        </div>

        {/* ===== ALT SATIR: Dijital Görünürlük (Sol) | Sonuç (Sağ) ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-6 mt-8">
            
            {/* Kart 3: Dijital Dünyada Görünürlük - Küre/Dünya İkonu */}
            <div className="flex items-start space-x-5">
                <div className="p-3.5 bg-[#F4F6F8] rounded-xl text-gray-900 shrink-0">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.25m0 0A11.936 11.936 0 0112 15c-3.11 0-5.952-1.132-8.156-3.003m0 0A8.98 8.98 0 013 12c0-.778.099-1.533.284-2.25"/>
                    </svg>
                </div>
                <div className="space-y-1.5">
                    <h4 className="text-lg md:text-xl font-bold text-gray-900">{tImportance('future.card3Title')}</h4>
                    <p className="text-gray-600 text-xs md:text-sm leading-relaxed">{tImportance('future.card3Desc')}</p>
                </div>
            </div>

            {/* Kart 5: Sonuç - Kitap/Defter İkonu */}
            <div className="flex items-start space-x-5">
                <div className="p-3.5 bg-[#F4F6F8] rounded-xl text-gray-900 shrink-0">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A1.5 1.5 0 0019 19.25V5.25a2.25 2.25 0 00-2.25-2.25H7.25A2.25 2.25 0 005 5.25v14l5.83-5.83z"/>
                    </svg>
                </div>
                <div className="space-y-1.5">
                    <h4 className="text-lg md:text-xl font-bold text-gray-900">{tImportance('future.card5Title')}</h4>
                    <p className="text-gray-600 text-xs md:text-sm leading-relaxed">{tImportance('future.card5Desc')}</p>
                </div>
            </div>

        </div>

    </div>
</section>
       
       {/* 3. SECTION: 03_01_2.png (Markanıza Nasıl Değer Katıyoruz?) */}
            <section className="w-full bg-white text-gray-900 font-sans py-10 px-6 md:px-16">
                <div className="max-w-7xl mx-auto space-y-16">
                    
                    {/* Üst Başlık Alanı ("ACW İstanbul" Sarı Renkli) */}
                    <div className="text-center space-y-2">
                        <div className="text-sm font-semibold tracking-wide text-gray-500 uppercase flex items-center justify-center space-x-1.5">
                            <span>Neden</span>
                            <span className="text-[#FFDE00] font-bold">ACW İstanbul</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">
                            {tImportance('whyAcw.title', { default: 'Markanıza Nasıl Değer Katıyoruz?' })}
                        </h2>
                    </div>

                    {/* 4'lü Yatay Kart Grid Yapısı (Büyük İkonlar) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        
                        {/* Kart 1: Marka Bütünlüğü (Rozet/Yıldız İkonu) */}
                        <div className="flex items-center space-x-4">
                            <div className="w-20 h-20 bg-[#F8F9FA] rounded-2xl flex items-center justify-center text-gray-900 shrink-0">
                                <svg className="w-14 h-14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-5.007 0m5.007 0V5.25A2.25 2.25 0 0012.75 3h-1.5a2.25 2.25 0 00-2.25 2.25v10.5m5.007 0H9.497"/>
                                    <circle cx="12" cy="8" r="3" />
                                </svg>
                            </div>
                            <div className="space-y-1">
                                <h4 className="font-bold text-gray-900 text-sm md:text-base">{tImportance('whyAcw.card1Title', { default: 'Marka Bütünlüğü' })}</h4>
                                <p className="text-gray-600 text-xs leading-relaxed">{tImportance('whyAcw.card1Desc', { default: 'Tüm tasarımlarınızda tutarlı görsel dili ile güçlü bir marka oluşturuyoruz.' })}</p>
                            </div>
                        </div>

                        {/* Kart 2: Profesyonel Görünüm (Elmas İkonu) */}
                        <div className="flex items-center space-x-4">
                            <div className="w-20 h-20 bg-[#F8F9FA] rounded-2xl flex items-center justify-center text-gray-900 shrink-0">
                                <svg className="w-14 h-14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"/>
                                </svg>
                            </div>
                            <div className="space-y-1">
                                <h4 className="font-bold text-gray-900 text-sm md:text-base">{tImportance('whyAcw.card2Title', { default: 'Profesyonel Görünüm' })}</h4>
                                <p className="text-gray-600 text-xs leading-relaxed">{tImportance('whyAcw.card2Desc', { default: 'Kaliteli ve özgün tasarımlar ile markanızın güvenilirliğini artırır, fark edilir kılarız.' })}</p>
                            </div>
                        </div>

                        {/* Kart 3: Hızlı Uygulama (Hız/Saat İkonu) */}
                        <div className="flex items-center space-x-4">
                            <div className="w-20 h-20 bg-[#F8F9FA] rounded-2xl flex items-center justify-center text-gray-900 shrink-0">
                                <svg className="w-14 h-14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8.25h18M3 15.75h12M12 4.5l4.5 3.75L12 12"/>
                                    <circle cx="17.5" cy="15.5" r="3.5" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.5 13.5v2l1.5 1"/>
                                </svg>
                            </div>
                            <div className="space-y-1">
                                <h4 className="font-bold text-gray-900 text-sm md:text-base">{tImportance('whyAcw.card3Title', { default: 'Hızlı Uygulama' })}</h4>
                                <p className="text-gray-600 text-xs leading-relaxed">{tImportance('whyAcw.card3Desc', { default: 'Zamanında teslim, esnek çalışma ve hızlı geri bildirim ile iş süreçlerinizi destekleriz.' })}</p>
                            </div>
                        </div>

                        {/* Kart 4: Çoklu Mecra Kullanımı (Sosyal Medya/İletişim İkonları) */}
                        <div className="flex items-center space-x-4">
                            <div className="w-20 h-20 bg-[#F8F9FA] rounded-2xl flex items-center justify-center text-gray-900 shrink-0">
                                <svg className="w-14 h-14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                    <rect x="3" y="3" width="7" height="7" rx="1" />
                                    <rect x="14" y="3" width="7" height="7" rx="1" />
                                    <rect x="3" y="14" width="7" height="7" rx="1" />
                                    <rect x="14" y="14" width="7" height="7" rx="1" />
                                </svg>
                            </div>
                            <div className="space-y-1">
                                <h4 className="font-bold text-gray-900 text-sm md:text-base">{tImportance('whyAcw.card4Title', { default: 'Çoklu Mecra Kullanımı' })}</h4>
                                <p className="text-gray-600 text-xs leading-relaxed">{tImportance('whyAcw.card4Desc', { default: 'Dijital ve basılı tüm mecralarda uyumlu tasarımlar ile mesajınızı daha geniş kitlelere ulaştırınız.' })}</p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            
            {/* 3. SECTION - 2. KISIM: 03_02.png (Grafik Tasarım Hizmetlerimiz - 1680px üstü 6'lı, altı Slider) */}
            <section className="w-full bg-[#F2F4F5] text-gray-900 font-sans py-20 px-6 md:px-16">
                <div className="max-w-[110rem] mx-auto space-y-16">
                    
                    {/* Üst Başlık Alanı */}
                    <div className="text-center space-y-3">
                        <span className="text-sm font-semibold tracking-wide text-gray-500 uppercase">
                            {tImportance('services.subtitle', { default: 'Hizmetlerimiz' })}
                        </span>
                        <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">
                            {tImportance('services.title', { default: 'Grafik Tasarım Hizmetlerimiz' })}
                        </h2>
                    </div>

                    {/* Hizmetler Konteynerı (1680px üstü 6'lı grid, altı yatay kaydırmalı slider) */}
                    <div className="relative group">
                        
                        {/* Kartlar Alanı */}
                        <div id="services-scroll-container" className="flex 2xl:grid 2xl:grid-cols-6 gap-6 overflow-x-auto 2xl:overflow-visible pb-6 2xl:pb-0 scrollbar-none scroll-smooth">
                            
                            {/* Hizmet 1: Logo Tasarımı */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm flex flex-col items-center text-center space-y-5 shrink-0 w-[260px] 2xl:w-auto">
                                <div className="text-gray-900 w-16 h-16 flex items-center justify-center">
                                    <svg className="w-18 h-18" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"/>
                                    </svg>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-lg md:text-xl font-bold text-gray-900">{tImportance('services.item1Title', { default: 'Logo Tasarımı' })}</h4>
                                    <p className="text-gray-600 text-xs leading-relaxed">{tImportance('services.item1Desc', { default: 'Markanızın kimliğini yansıtan, akılda kalıcı ve özgün logolar tasarlıyoruz.' })}</p>
                                </div>
                            </div>

                            {/* Hizmet 2: Kurumsal Kimlik */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm flex flex-col items-center text-center space-y-5 shrink-0 w-[260px] 2xl:w-auto">
                                <div className="text-gray-900 w-16 h-16 flex items-center justify-center">
                                    <svg className="w-18 h-18" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/>
                                    </svg>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-lg md:text-xl font-bold text-gray-900">{tImportance('services.item2Title', { default: 'Kurumsal Kimlik' })}</h4>
                                    <p className="text-gray-600 text-xs leading-relaxed">{tImportance('services.item2Desc', { default: 'Kartvizit, antetli kağıt, zarf ve dahası ile profesyonel bir kurumsal kimlik oluşturuyoruz.' })}</p>
                                </div>
                            </div>

                            {/* Hizmet 3: Sosyal Medya Tasarımı */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm flex flex-col items-center text-center space-y-5 shrink-0 w-[260px] 2xl:w-auto">
                                <div className="text-gray-900 w-16 h-16 flex items-center justify-center">
                                    <svg className="w-18 h-18" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"/>
                                    </svg>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-lg md:text-xl font-bold text-gray-900">{tImportance('services.item3Title', { default: 'Sosyal Medya Tasarımı' })}</h4>
                                    <p className="text-gray-600 text-xs leading-relaxed">{tImportance('services.item3Desc', { default: 'Dijital dünyada fark edilmenizi sağlayan, etkileyici sosyal medya içerikleri hazırlıyoruz.' })}</p>
                                </div>
                            </div>

                            {/* Hizmet 4: Katalog & Broşür */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm flex flex-col items-center text-center space-y-5 shrink-0 w-[260px] 2xl:w-auto">
                                <div className="text-gray-900 w-16 h-16 flex items-center justify-center">
                                    <svg className="w-18 h-18" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"/>
                                    </svg>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-lg md:text-xl font-bold text-gray-900">{tImportance('services.item4Title', { default: 'Katalog & Broşür' })}</h4>
                                    <p className="text-gray-600 text-xs leading-relaxed">{tImportance('services.item4Desc', { default: 'Ürün ve hizmetlerinizi en iyi şekilde tanıtan, profesyonel katalog ve broşürler tasarlıyoruz.' })}</p>
                                </div>
                            </div>

                            {/* Hizmet 5: Afiş & Poster */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm flex flex-col items-center text-center space-y-5 shrink-0 w-[260px] 2xl:w-auto">
                                <div className="text-gray-900 w-16 h-16 flex items-center justify-center">
                                    <svg className="w-18 h-18" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.657 0 1.208.53 1.119 1.243z"/>
                                    </svg>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-lg md:text-xl font-bold text-gray-900">{tImportance('services.item5Title', { default: 'Afiş & Poster' })}</h4>
                                    <p className="text-gray-600 text-xs leading-relaxed">{tImportance('services.item5Desc', { default: 'Etkinlik, kampanya ve tanıtım için yaratıcı afiş ve poster tasarımları.' })}</p>
                                </div>
                            </div>

                            {/* Hizmet 6: Ambalaj & Etiket */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm flex flex-col items-center text-center space-y-5 shrink-0 w-[260px] 2xl:w-auto">
                                <div className="text-gray-900 w-16 h-16 flex items-center justify-center">
                                    <svg className="w-18 h-18" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"/>
                                    </svg>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-lg md:text-xl font-bold text-gray-900">{tImportance('services.item6Title', { default: 'Ambalaj & Etiket' })}</h4>
                                    <p className="text-gray-600 text-xs leading-relaxed">{tImportance('services.item6Desc', { default: 'Ürünlerinize değer katan çarpıcı ambalaj ve etiket tasarımları.' })}</p>
                                </div>
                            </div>

                        </div>

                        {/* 1680px (2xl) Altı Ekranlar İçin Sağ / Sol Kaydırma Butonları */}
                        <div className="flex 2xl:hidden justify-center items-center gap-4 mt-6">
                            <button 
                                onClick={() => {
                                    const container = document.getElementById('services-scroll-container');
                                    if (container) container.scrollBy({ left: -280, behavior: 'smooth' });
                                }}
                                className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-gray-800 hover:bg-gray-100 transition-all cursor-pointer"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5"/></svg>
                            </button>
                            <button 
                                onClick={() => {
                                    const container = document.getElementById('services-scroll-container');
                                    if (container) container.scrollBy({ left: 280, behavior: 'smooth' });
                                }}
                                className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-gray-800 hover:bg-gray-100 transition-all cursor-pointer"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5"/></svg>
                            </button>
                        </div>

                    </div>

                </div>
            </section>
            
            {/* 4. SECTION: 04.png (Tasarım Sürecimiz & Portfolyo Örnekleri) */}
            <section className="w-full bg-white text-gray-900 font-sans mb-[-30px]" >
                
                {/* 1. Kısım: Siyah Arkaplanlı Tasarım Sürecimiz */}
                <div className="w-full bg-[#141414] text-white py-20 px-6 md:px-16 overflow-hidden">
                    <div className="max-w-7xl mx-auto space-y-16">
                        
                        {/* Başlık */}
                        <div className="text-center">
                            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
                                {tImportance('process.title', { default: 'Tasarım Sürecimiz' })}
                            </h2>
                        </div>

                        {/* 5 Adımlı Süreç Akışı */}
                        <div className="relative">
                            
                            {/* Arka Bağlantı Çizgisi (Desktop) */}
                            <div className="hidden lg:block absolute top-[28px] left-[10%] right-[10%] h-[2px] bg-[#fff] z-0"></div>

                            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-10 relative z-10">
                                
                                {/* Adım 1: Keşif */}
                                <div className="flex flex-col items-center text-center space-y-4">
                                    <div className="w-14 h-14 rounded-full bg-[#FFDE00] text-black font-extrabold text-xl flex items-center justify-center shadow-lg relative">
                                        1
                                    </div>
                                    <div className="text-white w-12 h-12 flex items-center justify-center">
                                        <svg className="w-20 h-20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"/>
                                        </svg>
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-xl font-bold">{tImportance('process.step1Title', { default: 'Keşif' })}</h4>
                                        <p className="text-gray-400 text-xs leading-relaxed max-w-[200px]">
                                            {tImportance('process.step1Desc', { default: 'Tüm tasarımlarınızda tutarlı görsel dili ile güçlü bir marka oluşturuyoruz.' })}
                                        </p>
                                    </div>
                                </div>

                                {/* Adım 2: Fikir */}
                                <div className="flex flex-col items-center text-center space-y-4">
                                    <div className="w-14 h-14 rounded-full bg-[#FFDE00] text-black font-extrabold text-xl flex items-center justify-center shadow-lg relative">
                                        2
                                    </div>
                                    <div className="text-white w-12 h-12 flex items-center justify-center">
                                        <svg className="w-20 h-20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"/>
                                        </svg>
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-xl font-bold">{tImportance('process.step2Title', { default: 'Fikir' })}</h4>
                                        <p className="text-gray-400 text-xs leading-relaxed max-w-[200px]">
                                            {tImportance('process.step2Desc', { default: 'Tüm tasarımlarınızda tutarlı görsel dili ile güçlü bir marka oluşturuyoruz.' })}
                                        </p>
                                    </div>
                                </div>

                                {/* Adım 3: Tasarım */}
                                <div className="flex flex-col items-center text-center space-y-4">
                                    <div className="w-14 h-14 rounded-full bg-[#FFDE00] text-black font-extrabold text-xl flex items-center justify-center shadow-lg relative">
                                        3
                                    </div>
                                    <div className="text-white w-12 h-12 flex items-center justify-center">
                                        <svg className="w-20 h-20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-5.043a15.994 15.994 0 011.622-3.395m0 0a3 3 0 015.78-1.128 2.25 2.25 0 012.4-2.245 4.5 4.5 0 01-8.4 2.245c0 .399.078.78.22 1.128m0 0a15.999 15.999 0 01-3.388 1.62m7.5-7.5l-3.75 3.75M16.5 10.5l3.75-3.75"/>
                                        </svg>
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-xl font-bold">{tImportance('process.step3Title', { default: 'Tasarım' })}</h4>
                                        <p className="text-gray-400 text-xs leading-relaxed max-w-[200px]">
                                            {tImportance('process.step3Desc', { default: 'Tüm tasarımlarınızda tutarlı görsel dili ile güçlü bir marka oluşturuyoruz.' })}
                                        </p>
                                    </div>
                                </div>

                                {/* Adım 4: Revizyon */}
                                <div className="flex flex-col items-center text-center space-y-4">
                                    <div className="w-14 h-14 rounded-full bg-[#FFDE00] text-black font-extrabold text-xl flex items-center justify-center shadow-lg relative">
                                        4
                                    </div>
                                    <div className="text-white w-12 h-12 flex items-center justify-center">
                                        <svg className="w-20 h-20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12l-3-3m0 0l-3 3m3-3v6m-1.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/>
                                        </svg>
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-xl font-bold">{tImportance('process.step4Title', { default: 'Revizyon' })}</h4>
                                        <p className="text-gray-400 text-xs leading-relaxed max-w-[200px]">
                                            {tImportance('process.step4Desc', { default: 'Tüm tasarımlarınızda tutarlı görsel dili ile güçlü bir marka oluşturuyoruz.' })}
                                        </p>
                                    </div>
                                </div>

                                {/* Adım 5: Teslim */}
                                <div className="flex flex-col items-center text-center space-y-4">
                                    <div className="w-14 h-14 rounded-full bg-[#FFDE00] text-black font-extrabold text-xl flex items-center justify-center shadow-lg relative">
                                        5
                                    </div>
                                    <div className="text-white w-12 h-12 flex items-center justify-center">
                                        <svg className="w-20 h-20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.875 2.122L7.5 21h9l-.625-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25"/>
                                        </svg>
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-xl font-bold">{tImportance('process.step5Title', { default: 'Teslim' })}</h4>
                                        <p className="text-gray-400 text-xs leading-relaxed max-w-[200px]">
                                            {tImportance('process.step5Desc', { default: 'Tüm tasarımlarınızda tutarlı görsel dili ile güçlü bir marka oluşturuyoruz.' })}
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>

                {/* 2. Kısım: Beyaz Arkaplanlı Portfolyo Örnekleri Grid ve Buton */}
                <div className="w-full bg-white py-14 px-6 md:px-16">
                    <div className="max-w-7xl mx-auto space-y-16">
                        
                        {/* 4x2 Proje Kartları Grid Yapısı */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-[30px]">
                            
                            {/* Kart 1: Logo Tasarım Örnekleri */}
                            <Link href="/referanslar" className="group bg-white  border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
                                <div className="w-full h-48 bg-gray-100 overflow-hidden">
                                    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop" alt="Logo" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                                </div>
                                <div className="flex items-center justify-between mt-auto" style={{ padding: 'calc(var(--spacing) * 3)' }}>
                                    <h4 className="font-bold text-gray-900 text-sm">{tImportance('portfolio.item1', { default: 'Logo Tasarım Örnekleri' })}</h4>
                                   <svg className="w-5 h-5 text-gray-500 group-hover:text-black transition-colors shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </Link>

                            {/* Kart 2: Katalog Örnekleri */}
                            <Link href="/referanslar" className="group bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
                                <div className="w-full h-48 bg-gray-100 overflow-hidden">
                                    <img src="https://images.unsplash.com/photo-1542744094-3a3124396d30?q=80&w=800&auto=format&fit=crop" alt="Katalog" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                                </div>
                             <div className="flex items-center justify-between mt-auto" style={{ padding: 'calc(var(--spacing) * 3)' }}>
                                    <h4 className="font-bold text-gray-900 text-sm">{tImportance('portfolio.item2', { default: 'Katalog Örnekleri' })}</h4>
                                      <svg className="w-5 h-5 text-gray-500 group-hover:text-black transition-colors shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                                    </svg>
                                 </div>
                            </Link>

                            {/* Kart 3: Kurumsal Sayfa Tasarım Örnekleri */}
                            <Link href="/referanslar" className="group bg-white  border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
                                <div className="w-full h-48 bg-gray-100 overflow-hidden">
                                    <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop" alt="Kurumsal" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                                </div>
                               <div className="flex items-center justify-between mt-auto" style={{ padding: 'calc(var(--spacing) * 3)' }}>
                                    <h4 className="font-bold text-gray-900 text-sm">{tImportance('portfolio.item3', { default: 'Kurumsal Sayfa Tasarım Örnekleri' })}</h4>
                                   <svg className="w-5 h-5 text-gray-500 group-hover:text-black transition-colors shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </Link>

                            {/* Kart 4: Kartvizit Örnekleri */}
                            <Link href="/referanslar" className="group bg-white  border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
                                <div className="w-full h-48 bg-gray-100 overflow-hidden">
                                    <img src="https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=800&auto=format&fit=crop" alt="Kartvizit" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                                </div>
                             <div className="flex items-center justify-between mt-auto" style={{ padding: 'calc(var(--spacing) * 3)' }}>
                                    <h4 className="font-bold text-gray-900 text-sm">{tImportance('portfolio.item4', { default: 'Kartvizit Örnekleri' })}</h4>
                                    <svg className="w-5 h-5 text-gray-500 group-hover:text-black transition-colors shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </Link>

                            {/* Kart 5: Afiş Örnekleri */}
                            <Link href="/referanslar" className="group bg-white  border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
                                <div className="w-full h-48 bg-gray-100 overflow-hidden">
                                    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop" alt="Afiş" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                                </div>
                                <div className="flex items-center justify-between mt-auto" style={{ padding: 'calc(var(--spacing) * 3)' }}>
                                    <h4 className="font-bold text-gray-900 text-sm">{tImportance('portfolio.item5', { default: 'Afiş Örnekleri' })}</h4>
                                    <svg className="w-5 h-5 text-gray-500 group-hover:text-black transition-colors shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </Link>

                            {/* Kart 6: Banner Örnekleri */}
                            <Link href="/referanslar" className="group bg-white  border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
                                <div className="w-full h-48 bg-gray-100 overflow-hidden">
                                    <img src="https://images.unsplash.com/photo-1542744094-3a3124396d30?q=80&w=800&auto=format&fit=crop" alt="Banner" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                                </div>
                             <div className="flex items-center justify-between mt-auto" style={{ padding: 'calc(var(--spacing) * 3)' }}>
                                    <h4 className="font-bold text-gray-900 text-sm">{tImportance('portfolio.item6', { default: 'Banner Örnekleri' })}</h4>
                                    <svg className="w-5 h-5 text-gray-500 group-hover:text-black transition-colors shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </Link>

                            {/* Kart 7: Sosyal Medya Tasarım Örnekleri */}
                            <Link href="/referanslar" className="group bg-white  border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
                                <div className="w-full h-48 bg-gray-100 overflow-hidden">
                                    <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop" alt="Sosyal Medya" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                                </div>
                                <div className="flex items-center justify-between mt-auto" style={{ padding: 'calc(var(--spacing) * 3)' }}>
                                    <h4 className="font-bold text-gray-900 text-sm">{tImportance('portfolio.item7', { default: 'Sosyal Medya Tasarım Örnekleri' })}</h4>
                                    <svg className="w-5 h-5 text-gray-500 group-hover:text-black transition-colors shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </Link>

                            {/* Kart 8: Ambalaj Tasarım Örnekleri */}
                            <Link href="/referanslar" className="group bg-white  border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
                                <div className="w-full h-48 bg-gray-100 overflow-hidden">
                                    <img src="https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=800&auto=format&fit=crop" alt="Ambalaj" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                                </div>
                                <div className="flex items-center justify-between mt-auto" style={{ padding: 'calc(var(--spacing) * 3)' }}>
                                    <h4 className="font-bold text-gray-900 text-sm">{tImportance('portfolio.item8', { default: 'Ambalaj Tasarım Örnekleri' })}</h4>
                                    <svg className="w-5 h-5 text-gray-500 group-hover:text-black transition-colors shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </Link>

                        </div>

                        {/* En Alttaki Buton */}
                        <div className="flex justify-center pt-2">
                            <Link href="/referanslar">
                                <Button 
                                    variant="outline"
                                    className="border-gray-300 text-gray-900 hover:bg-black hover:text-white px-10 py-4 rounded-lg font-bold transition-all text-sm cursor-pointer shadow-sm"
                                >
                                    {tImportance('portfolio.btnAll', { default: 'Tüm Çalışmalarımızı İnceleyin' })}
                                </Button>
                            </Link>
                        </div>

                    </div>
                </div>

            </section>
            
            
            
            
            {/* 5. SECTION: Global CTA / İletişim ve Teklif Banner Alanı */}
            <section className="w-full bg-white text-gray-900 font-sans py-6 px-6 md:px-16 border-t border-gray-100">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
                    
                    {/* Sol Bölüm: Sarı Çizgi, Kalın Başlık ve Dikey Çizgili Açıklama */}
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6 w-full lg:w-auto">
                        
                        {/* Sol Sarı Dikine Çizgi + İki Satır Başlık */}
                        <div className="flex items-center space-x-5">
                            <div className="w-1.5 h-16 bg-[#FFDE00] shrink-0"></div>
                            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight tracking-tight">
                                {tCommon('ctaSection.titleLine1', { default: 'Markanızı birlikte' })}<br />
                                {tCommon('ctaSection.titleLine2', { default: 'daha ileri taşıyalım.' })}
                            </h3>
                        </div>

                        {/* İnce Dikey Ayırıcı Çizgi (Desktop) */}
                        <div className="hidden xl:block w-[1px] h-14 bg-gray-200 mx-4"></div>

                        {/* Açıklama Metni */}
                        <p className="text-gray-600 text-xs md:text-sm max-w-xs leading-relaxed">
                            {tCommon('ctaSection.description', { default: 'Yaratıcı ve etkili tasarımlar ile markanızı en iyi şekilde yansıtmanıza yardımcı olalım.' })}
                        </p>

                    </div>

                    {/* Sağ Bölüm: Sarı Buton, Telefon ve E-posta */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 w-full lg:w-auto justify-end">
                        
                        {/* Teklif Al Butonu */}
                        <Button 
                            data-modal="teklif-al"
                            className="bg-[#FFDE00] text-black hover:bg-[#e6c800] px-8 py-4 rounded-none font-bold transition-all text-sm cursor-pointer shadow-sm w-full sm:w-auto text-center"
                        >
                            {tCommon('ctaSection.btnText', { default: 'Teklif Al' })}
                        </Button>

                        {/* İletişim Bilgileri (T. ve M.) */}
                        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center gap-4 sm:gap-6 text-sm text-gray-900">
                            
                            {/* Telefon */}
                            <div className="flex items-center space-x-2">
                                <span className="font-bold text-black">T.</span>
                                <a href="tel:+902122160119" className="hover:underline text-gray-700 font-medium">
                                    {tCommon('ctaSection.phone', { default: '+90 212 216 0119' })}
                                </a>
                            </div>

                            {/* E-posta */}
                            <div className="flex items-center space-x-2">
                                <span className="font-bold text-black">M.</span>
                                <a href="mailto:acw@acwistanbul.com" className="hover:underline text-gray-700 font-medium">
                                    {tCommon('ctaSection.email', { default: 'acw@acwistanbul.com' })}
                                </a>
                            </div>

                        </div>

                    </div>

                </div>
            </section>
       
        </main>
    );
}