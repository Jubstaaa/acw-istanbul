'use client'

import { useEffect, useState } from 'react'

import {
    ArrowRight,
    Bot,
    Camera,
    Code,
    Compass,
    Megaphone,
    Palette,
    Share2,
    Sparkles,
    TrendingUp,
    Video,
    X,
} from 'lucide-react'
import { useLocale } from 'next-intl'

import { Button } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'

export function WelcomePopup() {
    const locale = useLocale()
    const isTr = locale === 'tr'
    const [isOpen, setIsOpen] = useState(false)

    // Sayfa yüklendikten hemen sonra yarım saniye (500ms) gecikmeyle pıt diye açılır (Linter dostu ve prestijli UX)
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsOpen(true)
        }, 500)

        return () => clearTimeout(timer)
    }, [])

    const handleClose = () => {
        setIsOpen(false)
    }

    if (!isOpen) return null

    const servicesList = [
        {
            icon: Palette,
            titleEn: 'Graphic Design',
            titleTr: 'Grafik Tasarım',
        },
        {
            icon: Share2,
            titleEn: 'Social Media',
            titleTr: 'Sosyal Medya',
        },
        {
            icon: Code,
            titleEn: 'Web & Software',
            titleTr: 'Web & Yazılım',
        },
        {
            icon: Video,
            titleEn: 'Promo Films',
            titleTr: 'Tanıtım Filmi',
        },
        {
            icon: TrendingUp,
            titleEn: 'Meta, Google & SEO',
            titleTr: 'Meta, Google & SEO',
        },
        {
            icon: Bot,
            titleEn: 'Artificial AI',
            titleTr: 'Yapay Zekâ',
        },
        {
            icon: Camera,
            titleEn: 'Photography',
            titleTr: 'Fotoğrafçılık',
        },
        {
            icon: Megaphone,
            titleEn: 'PR & Org',
            titleTr: 'PR & Organizasyon',
        },
    ]

    return (
        <div className="animate-fade-in fixed inset-0 z-[9999] flex items-center justify-center bg-black/15 p-3 backdrop-blur-md transition-all sm:p-6">
            {/* 1920px ve üstünde %90 genişlik/yüksekliğe yakın ihtişamlı yapı, mobilde taşmayı önleyen esnek kutu */}
            <div className="custom-scrollbar relative flex max-h-[96vh] w-[95%] max-w-5xl flex-col justify-between overflow-x-hidden overflow-y-auto rounded-[30px] border border-[#FFDE00]/35 bg-[#141414] p-5 text-white shadow-[0_45px_100px_rgba(0,0,0,0.95)] sm:w-[92%] sm:rounded-[45px] sm:p-7 xl:max-w-6xl 2xl:min-h-[82vh] 2xl:w-[88vw] 2xl:p-14">
                <div>
                    {/* Kapatma Butonu */}
                    <button
                        aria-label="Kapat"
                        className="absolute top-5 right-5 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-[#FFDE00] hover:text-black sm:top-6 sm:right-6 sm:h-12 sm:w-12 2xl:top-8 2xl:right-8 2xl:h-14 2xl:w-14"
                        onClick={handleClose}>
                        <X className="size-5 sm:size-6 2xl:size-7" />
                    </button>

                    {/* Üst Etiket */}
                    <div className="mr-12 mb-3 inline-flex items-center gap-2 rounded-full bg-[#FFDE00]/15 px-4 py-1.5 text-[10px] font-bold tracking-wider text-[#FFDE00] uppercase sm:mr-0 sm:mb-4 sm:text-xs 2xl:px-5 2xl:py-2 2xl:text-sm">
                        <Sparkles className="size-4 shrink-0 2xl:size-5" />
                        <span className="leading-tight">
                            {isTr
                                ? 'ACW İstanbul - 25 Yıllık Sektör Tecrübesiyle'
                                : 'ACW Istanbul - 25 Years of Industry Expertise'}
                        </span>
                    </div>

                    {/* Başlık ve Alt Metin */}
                    <div>
                        <h2 className="text-2xl leading-tight font-extrabold tracking-tight uppercase sm:text-3xl md:text-4xl xl:text-5xl 2xl:text-6xl">
                            {isTr ? "Türkiye'nin En İyi" : 'The Best Digital'}{' '}
                            <br />
                            <span className="text-[#FFDE00]">
                                {isTr
                                    ? 'Dijital Reklam Ajansı'
                                    : 'Advertising Agency in Turkey'}
                            </span>
                        </h2>
                        <p className="mt-2.5 max-w-6xl text-xs leading-relaxed text-gray-300 sm:mt-3 sm:text-sm 2xl:text-base">
                            {isTr
                                ? 'ACW İstanbul olarak; 25 yıllık tasarım, marka yönetimi ve reklamcılık birikimimizi, yapay zekâ destekli modern pazarlama stratejileriyle birleştiriyoruz. Satışlarınızı patlatacak, dijital varlığınızı kusursuz yönetecek ve markanızı rakiplerinizin önüne taşıyacak 360 derece entegre çözümlerimizle tanışın. Doğru strateji, kusursuz uygulama ve ölçülebilir başarı için ilk adımı atın.'
                                : 'As ACW Istanbul, we combine our 25 years of design, brand management, and advertising expertise with AI-driven modern marketing strategies. Discover our 360-degree integrated solutions designed to skyrocket your sales, impeccably manage your digital presence, and elevate your brand far ahead of the competition. Take the first step for the right strategy, flawless execution, and measurable success.'}
                        </p>
                    </div>

                    {/* İkonlu Hizmetler Listesi */}
                    <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:grid-cols-4 sm:gap-3.5 2xl:mt-8 2xl:gap-5">
                        {servicesList.map((service, index) => {
                            const IconComponent = service.icon
                            return (
                                <div
                                    key={index}
                                    className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/[0.03] p-2.5 transition-all hover:border-[#FFDE00]/40 hover:bg-white/[0.06] sm:gap-3 sm:rounded-2xl sm:p-4 2xl:p-5">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFDE00]/15 text-[#FFDE00] sm:h-11 sm:w-12 sm:rounded-xl 2xl:h-14 2xl:w-14 2xl:rounded-2xl">
                                        <IconComponent className="size-4 sm:size-5.5 2xl:size-7" />
                                    </div>
                                    <span className="text-[10px] leading-tight font-bold text-gray-200 sm:text-xs 2xl:text-base">
                                        {isTr
                                            ? service.titleTr
                                            : service.titleEn}
                                    </span>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Butonlar Alanı */}
                <div className="mt-6 flex flex-col gap-3 sm:mt-8 2xl:mt-10">
                    <div className="flex flex-col gap-3 sm:flex-row">
                        {/* 1. Buton: Teklif Al (Popup kapanmaz) */}
                        <Link
                            className="flex-1"
                            href="/iletisim"
                            rel="noopener noreferrer"
                            target="_blank">
                            <Button className="h-full w-full cursor-pointer rounded-2xl bg-[#FFDE00] py-4 text-xs font-extrabold text-black shadow-lg transition-all hover:bg-[#e6c800] sm:py-4.5 sm:text-sm 2xl:py-5 2xl:text-base">
                                {isTr
                                    ? 'Ücretsiz Ön Görüşme / Teklif Al'
                                    : 'Get a Free Consultation / Quote'}
                                <ArrowRight className="ml-2 size-4.5" />
                            </Button>
                        </Link>

                        {/* 2. Buton: Hizmetlerimizi Keşfet (Popup kapanmaz) */}
                        <Link
                            className="flex-1"
                            href="/neler-yapiyoruz"
                            rel="noopener noreferrer"
                            target="_blank">
                            <Button
                                className="h-full w-full cursor-pointer rounded-2xl border-white/20 bg-transparent py-4 text-xs font-bold text-white transition-all hover:bg-white hover:text-black sm:py-4.5 sm:text-sm 2xl:py-5 2xl:text-base"
                                variant="outline">
                                {isTr
                                    ? 'Hizmetlerimizi Keşfet'
                                    : 'Explore Services'}
                            </Button>
                        </Link>

                        {/* 3. Buton: Sitemizi Keşfet (Tıklayınca popup kapanır) */}
                        <button
                            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#FFDE00]/40 bg-[#FFDE00]/10 py-4 text-xs font-bold text-[#FFDE00] shadow-md transition-all hover:bg-[#FFDE00] hover:text-black sm:py-4.5 sm:text-sm 2xl:py-5 2xl:text-base"
                            onClick={handleClose}>
                            <Compass className="size-4.5 2xl:size-5" />
                            {isTr ? 'Sitemizi Keşfet' : 'Explore Our Site'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
