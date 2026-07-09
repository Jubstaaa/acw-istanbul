import type { Locale } from '@/i18n/routing'

type L = Record<Locale, string>

export const siteConfig = {
    name: 'ACW İstanbul',
    legalName: 'ACW İstanbul Reklam Ajansı',
    domain: 'https://www.acwistanbul.com',
    creativeDirector: 'Cüneyt Şekerci',
    foundedYear: 1999,
    contact: {
        address: 'Mecidiyeköy Mah. Şehit Ahmet Sk. İz Çınar Konakları No:12/14 D:1, Şişli / İstanbul',
        phones: ['+90 212 216 0119', '+90 532 645 33 80'],
        email: 'acw@acwistanbul.com',
        mapLat: 41.061484,
        mapLng: 28.992203,
    },
    socials: {
        instagram: 'https://www.instagram.com/acwistanbull/',
        facebook: 'https://www.facebook.com/acwistanbul',
        twitter: 'https://twitter.com/acwistanbul',
        linkedin: 'https://www.linkedin.com/in/acw-istanbul-reklam-ajansi-5b201b123/',
        youtube: 'https://www.youtube.com/channel/UCLX7uF7CBQyblR5yl9E0Wnw',
        behance: 'https://www.behance.net/acwistanbul',
        pinterest: 'https://tr.pinterest.com/acwistanbul/',
    },
} as const

export interface ServiceMeta {
    slug: string
    icon: string
    title: L
    tagline: L
}

export const services: ServiceMeta[] = [
    {
        slug: 'web-tasarim-ve-e-ticaret-yazilim',
        icon: 'Code2',
        title: {
            tr: 'Web Tasarım & E-Ticaret Yazılım',
            en: 'Web Design & E-Commerce',
            ru: 'Веб-дизайн и e-commerce',
        },
        tagline: {
            tr: 'Kodlarla kurulan dijital mimari; hızlı, ölçeklenebilir ve dönüşüm odaklı web deneyimleri.',
            en: 'Digital architecture built with code; fast, scalable and conversion-focused web experiences.',
            ru: 'Цифровая архитектура на коде: быстрые, масштабируемые и конверсионные веб-решения.',
        },
    },
    {
        slug: 'grafik-tasarim',
        icon: 'PenTool',
        title: {
            tr: 'Grafik Tasarım & Kurumsal Kimlik',
            en: 'Graphic Design & Branding',
            ru: 'Графический дизайн и брендинг',
        },
        tagline: {
            tr: 'Markanızın görsel dilini kuran, akılda kalıcı kurumsal kimlik ve tasarım çözümleri.',
            en: 'Memorable identity and design systems that build your brand’s visual language.',
            ru: 'Запоминающийся фирменный стиль и дизайн-системы для визуального языка бренда.',
        },
    },
    {
        slug: 'sosyal-medya-yonetimi',
        icon: 'Share2',
        title: {
            tr: 'Sosyal Medya Yönetimi',
            en: 'Social Media Management',
            ru: 'Управление соцсетями',
        },
        tagline: {
            tr: 'İçerik, topluluk ve strateji ile markanızı sosyal mecralarda büyütüyoruz.',
            en: 'Growing your brand on social platforms through content, community and strategy.',
            ru: 'Развиваем ваш бренд в соцсетях через контент, сообщество и стратегию.',
        },
    },
    {
        slug: 'icerik-yonetimi-ve-seo-calismalari',
        icon: 'Search',
        title: {
            tr: 'İçerik Yönetimi & SEO',
            en: 'Content & SEO',
            ru: 'Контент и SEO',
        },
        tagline: {
            tr: 'Arama motorlarında görünürlük ve doğru içerikle kalıcı organik büyüme.',
            en: 'Lasting organic growth through search visibility and the right content.',
            ru: 'Устойчивый органический рост за счёт видимости в поиске и правильного контента.',
        },
    },
    {
        slug: 'tanitim-ve-reklam-filmi',
        icon: 'Clapperboard',
        title: {
            tr: 'Tanıtım & Reklam Filmi',
            en: 'Commercials & Video',
            ru: 'Ролики и видеопродакшн',
        },
        tagline: {
            tr: 'Fikirden kurguya, hikâyenizi anlatan prodüksiyon ve reklam filmleri.',
            en: 'From concept to edit, productions and commercials that tell your story.',
            ru: 'От идеи до монтажа — продакшн и ролики, которые рассказывают вашу историю.',
        },
    },
    {
        slug: 'reklam-fotografciligi',
        icon: 'Camera',
        title: {
            tr: 'Reklam Fotoğrafçılığı',
            en: 'Advertising Photography',
            ru: 'Рекламная фотография',
        },
        tagline: {
            tr: 'Ürün ve markanızı en güçlü şekilde anlatan profesyonel çekimler.',
            en: 'Professional shoots that present your product and brand at their strongest.',
            ru: 'Профессиональная съёмка, которая выгодно представляет продукт и бренд.',
        },
    },
    {
        slug: 'pr-ve-organizasyon',
        icon: 'Megaphone',
        title: {
            tr: 'PR & Organizasyon',
            en: 'PR & Events',
            ru: 'PR и мероприятия',
        },
        tagline: {
            tr: 'Markanızı doğru kitleye, doğru mesajla ulaştıran halkla ilişkiler ve etkinlikler.',
            en: 'Public relations and events that reach the right audience with the right message.',
            ru: 'PR и мероприятия, доносящие нужное сообщение до нужной аудитории.',
        },
    },
    {
        slug: 'bt-hizmetleri',
        icon: 'Server',
        title: {
            tr: 'BT Hizmetleri',
            en: 'IT Services',
            ru: 'ИТ-услуги',
        },
        tagline: {
            tr: 'Altyapı, güvenlik ve sunucu çözümleriyle dijital operasyonunuzun teknik omurgası.',
            en: 'The technical backbone of your digital operation: infrastructure, security and servers.',
            ru: 'Техническая основа вашего цифрового бизнеса: инфраструктура, безопасность и серверы.',
        },
    },
    {
        slug: 'yapay-zeka',
        icon: 'Sparkles',
        title: {
            tr: 'Yapay Zekâ Çözümleri',
            en: 'AI Solutions',
            ru: 'ИИ-решения',
        },
        tagline: {
            tr: 'Yapay zekâ destekli üretim, otomasyon ve veriye dayalı pazarlama uygulamaları.',
            en: 'AI-assisted production, automation and data-driven marketing applications.',
            ru: 'Производство с ИИ, автоматизация и маркетинг на основе данных.',
        },
    },
]

export function serviceBySlug(slug: string) {
    return services.find((s) => s.slug === slug)
}

export interface NavItem {
    href: string
    label: L
}

export const mainNav: NavItem[] = [
    { href: '/hakkimizda', label: { tr: 'Biz Kimiz', en: 'About', ru: 'О нас' } },
    { href: '/neler-yapiyoruz', label: { tr: 'Neler Yapıyoruz', en: 'What We Do', ru: 'Услуги' } },
    { href: '/referanslar', label: { tr: 'Referanslar', en: 'References', ru: 'Клиенты' } },
    { href: '/ekip', label: { tr: 'Ekip', en: 'Team', ru: 'Команда' } },
    { href: '/blog', label: { tr: 'Blog', en: 'Blog', ru: 'Блог' } },
    { href: '/iletisim', label: { tr: 'İletişim', en: 'Contact', ru: 'Контакты' } },
]
