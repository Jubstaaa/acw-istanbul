import Image from 'next/image'

import { Button } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'
import { CDN_BASE } from '@/lib/cdn'

import { type HeroSlide, HeroSlides } from './hero-slides'

const HERO_SLIDES: HeroSlide[] = [
    {
        descriptionEn:
            "We manage all your brand's needs—from advertising, design, social media, and digital marketing to Google & Meta Ads, SEO, web development, production, and brand communication—all from a single source.",
        descriptionTr:
            'Markanızın ihtiyaç duyduğu reklam, tasarım, sosyal medya, dijital pazarlama, Google & Meta Ads, SEO, web, prodüksiyon ve marka iletişimini tek merkezden yönetiyoruz.',
        id: '01',
        titleLine1En: '360° Advertising and Brand Management',
        titleLine1Tr: '360° Reklam ve Marka Yönetimi',
        titleLine2En: 'From Strategy to Results Single Team.',
        titleLine2Tr: 'Stratejiden Sonuca Tek Ekip.',
        topTagEn: 'Istanbul Advertising Agency',
        topTagTr: 'İstanbul Reklam Ajansı',
    },
    {
        descriptionEn:
            'We elevate your advertising budget to maximum efficiency with AI-driven modern marketing tools and flawless optimization processes.',
        descriptionTr:
            'Yapay zekâ destekli modern pazarlama araçları ve kusursuz optimizasyon süreçleriyle reklam bütçenizi maksimum verimliliğe taşıyoruz.',
        id: '02',
        titleLine1En: 'AI-Powered',
        titleLine1Tr: 'Yapay Zekâ Destekli',
        titleLine2En: 'Performance Optimization.',
        titleLine2Tr: 'Performans Optimizasyonu.',
        topTagEn: 'DIGITAL MARKETING & SEO',
        topTagTr: 'DİJİTAL PAZARLAMA & SEO',
    },
    {
        descriptionEn:
            'Make a difference in the digital world with original designs, modern web technologies, and interfaces that elevate user experience.',
        descriptionTr:
            'Özgün tasarımlar, modern web teknolojileri ve kullanıcı deneyimini zirveye çıkaran arayüzlerle dijital dünyada fark yaratın.',
        id: '03',
        titleLine1En: 'Original Design &',
        titleLine1Tr: 'Özgün Tasarım &',
        titleLine2En: 'Flawless Coding.',
        titleLine2Tr: 'Kusursuz Kodlama.',
        topTagEn: 'WEB SOFTWARE & UI/UX',
        topTagTr: 'WEB YAZILIM & ARAYÜZ',
    },
    {
        descriptionEn:
            'Immortalize your brand story with cinematic quality promo films, professional photo shoots, and memorable productions.',
        descriptionTr:
            'Markanızın hikayesini sinematik kalitede tanıtım filmleri, profesyonel fotoğraf çekimleri ve akılda kalıcı prodüksiyonlarla ölümsüzleştirin.',
        id: '04',
        titleLine1En: 'Cinematic Quality',
        titleLine1Tr: 'Sinematik Kalitede',
        titleLine2En: 'Visual Production.',
        titleLine2Tr: 'Görsel Prodüksiyon.',
        topTagEn: 'PRODUCTION & MEDIA',
        topTagTr: 'PRODÜKSİYON & MEDYA',
    },
    {
        descriptionEn:
            'We execute PR campaigns that strengthen your corporate identity and unforgettable corporate events that engage your audience.',
        descriptionTr:
            'Kurumsal kimliğinizi güçlendiren PR çalışmaları ve kitlenizi harekete geçiren unutulmaz kurumsal organizasyonlara imza atıyoruz.',
        id: '05',
        titleLine1En: 'Strategic Communication &',
        titleLine1Tr: 'Stratejik İletişim &',
        titleLine2En: 'Flawless Event.',
        titleLine2Tr: 'Kusursuz Etkinlik.',
        topTagEn: 'PR & CORPORATE COMMUNICATION',
        topTagTr: 'PR & KURUMSAL İLETİŞİM',
    },
]

const HIGHLIGHTS = [
    {
        labelEnLine1: '25+ Years',
        labelEnLine2: 'Experience',
        labelTrLine1: '25+ Yıllık',
        labelTrLine2: 'Deneyim',
        svgPath:
            'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    },
    {
        labelEnLine1: '360°',
        labelEnLine2: 'Service',
        labelTrLine1: '360°',
        labelTrLine2: 'Hizmet',
        svgPath:
            'M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm1-13h-2v6h6v-2h-4z',
    },
    {
        labelEnLine1: 'Single Team',
        labelEnLine2: 'Strategy',
        labelTrLine1: 'Tek Ekip',
        labelTrLine2: 'Tek Strateji',
        svgPath:
            'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
    },
    {
        labelEnLine1: 'Results',
        labelEnLine2: 'Driven',
        labelTrLine1: 'Sonuç',
        labelTrLine2: 'Odaklı Çalışma',
        svgPath:
            'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    },
]

export function Hero({ isTr }: { isTr: boolean }) {
    return (
        <section className="relative flex min-h-[92vh] items-center overflow-hidden px-6 pt-32 pb-20 md:px-16">
            <div className="absolute inset-0 z-0">
                <Image
                    alt="Background"
                    className="object-cover object-center brightness-[30%] transition-all duration-700 ease-in-out"
                    fetchPriority="high"
                    fill
                    loading="eager"
                    sizes="100vw"
                    src={`${CDN_BASE}/media/bg-neler-yapiyoruz.png`}
                />
            </div>

            <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
                <HeroSlides isTr={isTr} slides={HERO_SLIDES}>
                    <div className="flex flex-wrap gap-4 pt-4">
                        <Button
                            className="group h-12 min-w-[200px] cursor-pointer rounded-none bg-[#FFDE00] px-8 py-4 text-sm font-extrabold text-black shadow-lg transition-all hover:bg-[#e6c800]"
                            data-modal="teklif-al">
                            <span className="flex items-center justify-center gap-2">
                                {isTr ? 'TEKLİF AL' : 'GET A QUOTE'}
                                <ArrowIcon />
                            </span>
                        </Button>

                        <Link href="/referanslar" target="_blank">
                            <Button
                                className="group h-12 min-w-[200px] cursor-pointer rounded-none border-white/30 bg-transparent px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-black"
                                variant="outline">
                                <span className="flex items-center justify-center gap-2">
                                    {isTr
                                        ? 'REFERANSLARIMIZ'
                                        : 'OUR REFERENCES'}
                                    <ArrowIcon />
                                </span>
                            </Button>
                        </Link>
                    </div>

                    <div className="grid max-w-3xl grid-cols-2 gap-x-8 gap-y-6 border-t border-white/0 pt-10 sm:flex sm:items-center sm:justify-start">
                        {HIGHLIGHTS.map((feat, idx) => (
                            <div
                                className={`relative flex flex-col items-center gap-2 text-center sm:items-start sm:text-left ${
                                    idx !== 3
                                        ? 'sm:border-r sm:border-white/10 sm:pr-8'
                                        : ''
                                }`}
                                key={idx}>
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center text-[#FFDE00]">
                                    <svg
                                        className="h-8 w-8 fill-none stroke-current stroke-[1.8]"
                                        viewBox="0 0 24 24">
                                        <path
                                            d={feat.svgPath}
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <div className="flex flex-col text-xs leading-tight font-extrabold text-white sm:text-sm">
                                    <span>
                                        {isTr
                                            ? feat.labelTrLine1
                                            : feat.labelEnLine1}
                                    </span>
                                    <span>
                                        {isTr
                                            ? feat.labelTrLine2
                                            : feat.labelEnLine2}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </HeroSlides>
            </div>
        </section>
    )
}

function ArrowIcon() {
    return (
        <svg
            className="lucide lucide-arrow-right transition-transform group-hover:translate-x-1"
            fill="none"
            height="14"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
            width="14"
            xmlns="http://www.w3.org/2000/svg">
            <path d="M5 12h14"></path>
            <path d="m12 5 7 7-7 7"></path>
        </svg>
    )
}
