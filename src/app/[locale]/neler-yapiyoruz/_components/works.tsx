import { CDN_BASE } from '@/lib/cdn'

import type { WorkItem } from './work-lightbox'

import { WorksCarousel } from './works-carousel'

const WORKS: WorkItem[] = [
    {
        descEn: 'Social media, production, advertising and digital management.',
        descTr: 'Sosyal medya, prodüksiyon, reklam ve dijital yönetim.',
        image: `${CDN_BASE}/media/HB.png`,
        tagEn: '360° Brand Management',
        tagTr: '360° Marka Yönetimi',
        title: 'Hacıbaba Pastaneleri',
    },
    {
        descEn: 'France location-based social media and ad management.',
        descTr: 'Fransa lokasyon bazlı sosyal medya ve reklam yönetimi.',
        image: `${CDN_BASE}/media/PRODOR.png`,
        tagEn: 'Social Media & Ads',
        tagTr: 'Sosyal Medya & Reklam',
        title: 'Prodor Plus',
    },
    {
        descEn: 'B2B content creation and international digital communication.',
        descTr: 'B2B içerik üretimi ve uluslararası dijital iletişim.',
        image: `${CDN_BASE}/media/SAMPI10.png`,
        tagEn: 'Social Media & Digital Ads',
        tagTr: 'Sosyal Medya & Dijital Reklam',
        title: 'Sampi10 Tekstil',
    },
    {
        descEn: 'Content creation, social media management and digital ads.',
        descTr: 'İçerik üretimi, sosyal medya yönetimi ve dijital reklam.',
        image: `${CDN_BASE}/media/ESC.png`,
        tagEn: 'Social Media Management',
        tagTr: 'Sosyal Medya Yönetimi',
        title: 'Escarelle',
    },
    {
        descEn: 'Promo film production and corporate contents.',
        descTr: 'Tanıtım filmi prodüksiyon ve kurumsal içerikler.',
        image: `${CDN_BASE}/media/FORMA_MAKINA.png`,
        tagEn: 'Promo Film',
        tagTr: 'Tanıtım Filmi',
        title: 'Forma Makina',
    },
    {
        descEn: 'Social media, production, advertising and digital management.',
        descTr: 'Sosyal medya, prodüksiyon, reklam ve dijital yönetim.',
        image: `${CDN_BASE}/media/KASAR_DUAL.png`,
        tagEn: '360° Brand Management',
        tagTr: '360° Marka Yönetimi',
        title: 'Kasar Dual',
    },
    {
        descEn: 'Content creation, social media management and digital ads.',
        descTr: 'İçerik üretimi, sosyal medya yönetimi ve dijital reklam.',
        image: `${CDN_BASE}/media/APRESAN.png`,
        tagEn: 'Social Media Management',
        tagTr: 'Sosyal Medya Yönetimi',
        title: 'Apresan',
    },
    {
        descEn: 'Corporate web site development, social media management, and digital communication.',
        descTr: 'Kurumsal web sitesi geliştirme, sosyal medya yönetimi ve dijital iletişim.',
        image: `${CDN_BASE}/media/EMS_YAPI.png`,
        tagEn: 'Web Site & Social Media',
        tagTr: 'Web Sitesi & Sosyal Medya',
        title: 'EMS Yapı',
    },
    {
        descEn: 'Website design, content creation, social media management, and digital ads.',
        descTr: 'Web sitesi tasarımı, içerik üretimi, sosyal medya yönetimi ve dijital reklam.',
        image: `${CDN_BASE}/media/BRANDVADI.png`,
        tagEn: 'Web & Social Management',
        tagTr: 'Web & Sosyal Yönetimi',
        title: 'Brand Vadi',
    },
    {
        descEn: 'Custom web site development and comprehensive digital content creation.',
        descTr: 'Özel web sitesi geliştirme ve kapsamlı dijital içerik üretimi.',
        image: `${CDN_BASE}/media/MOVENPICK.png`,
        tagEn: 'Web Development & Content',
        tagTr: 'Web Geliştirme & İçerik',
        title: 'Mövenpick',
    },
]

export function Works({ isTr }: { isTr: boolean }) {
    return (
        <section className="relative w-full overflow-hidden bg-[#f4f5f5] py-8 text-black">
            <WorksCarousel
                heading={
                    <>
                        <span className="mb-1 text-xs font-bold tracking-[0.2em] text-[#FFB800] uppercase">
                            {isTr ? 'ÇALIŞMALARIMIZ' : 'OUR WORKS'}
                        </span>
                        <h2 className="mb-1.5 text-3xl font-extrabold tracking-tight text-[#111111] md:text-4xl">
                            {isTr
                                ? 'Anlatmak Yerine Gösterelim.'
                                : 'Let Us Show Instead Of Telling.'}
                        </h2>
                        <p className="max-w-xl text-sm text-gray-600 md:text-base">
                            {isTr
                                ? 'Farklı sektörlerde markalar için ürettiğimiz seçili çalışmalar.'
                                : 'Selected works we produced for brands in different sectors.'}
                        </p>
                    </>
                }
                isTr={isTr}
                works={WORKS}
            />
        </section>
    )
}
