import type { Locale } from '@/i18n/routing'

export interface WhatWeDoCopy {
    areasHeading: string
    callout: string
    calloutLead: string
    finale: string[]
    lead: string
    p1: string
    p2: string
    p3: string
    p4: string
    quotes: string[]
    quotesTail: string
    strengthen: string
}

export interface AreaCard {
    label: Record<Locale, string>
    slug: string
}

export const COPY: Record<Locale, WhatWeDoCopy> = {
    en: {
        areasHeading: 'OUR EXPERTISE',
        callout:
            "We work professionally. If your brand name appears somewhere, that's our business. From business cards to corporate films, from catalogs to mobile apps — every detail is on our radar.",
        calloutLead: '**This is important for you to know:**',
        finale: [
            '**But if you say:**',
            '"I need a team that thinks, creates and takes ownership for my brand"... Then we\'re here.',
            "**Acwistanbul — plenty of ideas, coffee's ready, let's get to work.**",
        ],
        lead: 'We work very hard to succeed...',
        p1: '"Working hard" for us doesn\'t just mean overtime; it means creating, solving, making people think, making them feel.',
        p2: "Let's admit it: we started with 10 fingers, now we don't even know which finger does what. We build brands, develop strategies, design sales-focused campaigns, handle PR, produce content, establish digital presence, fly high in design... And sometimes we make coffee too. But that's just for us.",
        p3: '**Need corporate identity? Product launch?**',
        p4: 'Campaigns, catalogs, social media, websites, commercials, drone shots, logo design, documentaries, VR experiences, billboards, packaging design, TikTok scripts... We do it all. All from our own kitchen. And yes, in that kitchen we ask every day "what are we cooking today?" The menu changes but the flavor remains constant.',
        quotes: [
            '💬 "We need a catalog but don\'t overcomplicate it, okay?"',
            '💬 "How much for a website but keep it super simple..."',
            '💬 "We want a logo but our nephew drew something we\'d like it to resemble..."',
            '💬 "We\'re thinking about a commercial but the budget is a bit... well..."',
        ],
        quotesTail:
            'If you say... Our answers might come with lots of winks, little sleep and slight smiles. 😊',
        strengthen: 'Strengthen Your Brand with ACW Istanbul',
    },
    tr: {
        areasHeading: 'HİZMET ALANLARIMIZ',
        callout:
            'Biz kurumsal çalışırız. Markanızın adının geçtiği her noktaya elimiz değiyorsa, o iş bizim işimizdir. Kartvizitten kurumsal filme, katalogdan mobil uygulamaya kadar her detay bizim radarımızda.',
        calloutLead: '**Şunu bilmeniz önemli:**',
        finale: [
            '**Ama eğer;**',
            '“Markam için düşünen, üreten, sahiplenen bir ekip lazım” diyorsanız… O zaman biz buradayız.',
            '**Acwistanbul – fikir çok, kahve hazır, işe başlıyoruz.**',
        ],
        lead: 'Başarılı olmak için çoook çalışıyoruz...',
        p1: '“Çok çalışmak” bizde sadece mesai uzatmak demek değil; yaratmak, çözmek, düşündürmek, hissettirmek demek.',
        p2: 'İtiraf edelim: 10 parmağımızla başladık, şimdi hangi parmak hangi işi yapıyor biz de tam bilmiyoruz. Marka yaratıyoruz, strateji kurguluyoruz, satış odaklı kampanyalar tasarlıyoruz, PR yapıyoruz, içerik üretiyoruz, dijitalde var ediyoruz, tasarımda uçuyoruz... Arada kahve de yapıyoruz. Ama onu sadece kendimize.',
        p3: '**Kurumsal kimlik mi lazım? Ürün lansmanı mı?**',
        p4: 'Kampanya, katalog, sosyal medya, web sitesi, reklam filmi, drone çekimi, logo tasarımı, belgesel, VR deneyimi, billboard, kutu tasarımı, TikTok senaryosu… Hepsi bizde. Hepsi kendi mutfağımızdan. Ve evet, o mutfakta her gün “bugün ne pişiriyoruz?” diye soruyoruz. Menü değişiyor ama lezzet sabit.',
        quotes: [
            "💬 “Bize bi' katalog lazım ama çok kurcalamayın olur mu?”",
            '💬 “Web sitesi kaça çıkar ama böyle çok sade olacak…”',
            '💬 “Logo istiyoruz ama bizim yeğen bir şeyler çizmişti ona benzesin…”',
            '💬 “Reklam filmi düşünüyorduk ama bütçe biraz… e yani…”',
        ],
        quotesTail:
            'Derseniz… Cevaplarımız bol göz kırpmalı, az uykulu ve hafif tebessümlü olabilir. 😊',
        strengthen: 'ACW İstanbul ile Markanızı Güçlendirin',
    },
}

export const AREA_CARDS: AreaCard[] = [
    {
        label: { en: 'Brand Identity\nand Design', tr: 'Grafik\nTasarım' },
        slug: 'grafik-tasarim',
    },
    {
        label: { en: 'Social Media\nManagement', tr: 'Sosyal Medya\nYönetimi' },
        slug: 'sosyal-medya-yonetimi',
    },
    {
        label: {
            en: 'Web Design and\nE-Commerce Solutions',
            tr: 'Web Sitesi\nYazılım',
        },
        slug: 'web-tasarim-ve-e-ticaret-yazilim',
    },
    {
        label: {
            en: 'Promotional and\nCommercial Film',
            tr: 'Tanıtım ve\nReklam Filmi',
        },
        slug: 'tanitim-ve-reklam-filmi',
    },
    {
        label: {
            en: 'Meta & Google Ads\nManagement and SEO',
            tr: 'Meta, Google ADS Reklam Yönetimi\nve SEO Çalışmaları',
        },
        slug: 'meta-google-ads-reklam-yonetimi-ve-seo-calismalari',
    },
    {
        label: { en: 'AI-Powered\nSolutions', tr: 'Yapay\nZeka' },
        slug: 'yapay-zeka',
    },
    {
        label: { en: 'Commercial\nPhotography', tr: 'Reklam\nFotoğrafçılığı' },
        slug: 'reklam-fotografciligi',
    },
    {
        label: {
            en: 'Public Relations\nand Events',
            tr: 'PR ve\nOrganizasyon',
        },
        slug: 'pr-ve-organizasyon',
    },
]
