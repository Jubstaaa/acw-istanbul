'use client'

import {
    CHART_ICON,
    PEOPLE_ICON,
} from '@/components/service-page/service-icons'
import { media } from '@/components/service-page/service-media'
import { ServicePage } from '@/components/service-page/service-page'
import { ImportanceSection } from '@/components/service-page/service-sections'

const BENEFIT_ICONS = [
    [PEOPLE_ICON],
    [CHART_ICON],
    ['M13 10V3L4 14h7v7l9-11h-7z'],
    [{ r: 10 }, { r: 6 }, { r: 2 }],
    [
        'M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7',
    ],
]

const PORTFOLIO = [
    {
        alt: 'Meta Reklam Örnekleri',
        src: media('meta-reklam-calismalarimiz.png'),
    },
    {
        alt: 'Google Ads Kampanyaları',
        src: media('google-ads-calismalarimiz.png'),
    },
    { alt: 'SEO Sayfa Örnekleri', src: media('google-seo-calismalarimiz.png') },
    {
        alt: 'Landing Page Örnekleri',
        src: media('landing-page-ornekleri-calismalarimiz.png'),
    },
    {
        alt: 'Raporlama Panelleri',
        src: media('raporlama-paneli-calismalarimiz.png'),
    },
    {
        alt: 'Dönüşüm Odaklı Kampanyalar',
        src: media('kampanya-calismalarimiz.png'),
    },
    {
        alt: 'Anahtar Kelime Çalışmaları',
        src: media('anahtar-kelimeler-calismalarimiz.png'),
    },
    {
        alt: 'Performans Dashboardları',
        src: media('dashboard-calismalarimiz.png'),
    },
]

export default function AdsSeoPage() {
    return (
        <ServicePage
            compact={false}
            heroImage={media('meta-ads.png')}
            heroStyle={{
                headline: 'large',
                layout: 'tall',
                subtitle: 'accent',
            }}
            intro={
                <ImportanceSection
                    compact={false}
                    icons={BENEFIT_ICONS}
                    namespace="AdsSeo"
                />
            }
            namespace="AdsSeo"
            portfolio={PORTFOLIO}
            whyAcwIcons={[1, 2, 3, 4, 10]}
        />
    )
}
