'use client'

import {
    CHART_ICON,
    PEOPLE_ICON,
} from '@/components/service-page/service-icons'
import { media } from '@/components/service-page/service-media'
import { ServicePage } from '@/components/service-page/service-page'
import { ImportanceSection } from '@/components/service-page/service-sections'

const BENEFIT_ICONS = [
    ['M12 2a10 10 0 107.071 17.071M12 6v6l4 2', { cy: 14, r: 1.5 }, 'M6 18h12'],
    [PEOPLE_ICON],
    [
        'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
    ],
    [CHART_ICON],
    [
        'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    ],
]

const PORTFOLIO = [
    { alt: 'Kurumsal Web Sitesi', src: media('kurumsal-calismalarimiz.png') },
    { alt: 'E-Ticaret', src: media('e-ticaret-calimalarimiz.png') },
    { alt: 'Landing Page', src: media('landing-page-calismalarimiz.png') },
    { alt: 'UI / UX Tasarım', src: media('ui-design-calismalarimiz.png') },
    { alt: 'Yazılım Paneli', src: media('yazilim-paneli-calismalarimiz.png') },
    {
        alt: 'Mobil Uyumlu Tasarımlar',
        src: media('mobil-uyumlu-calismalarimiz.png'),
    },
    {
        alt: 'Rezervasyon Sistemi',
        src: media('rezervasyon-calismalarimiz.png'),
    },
    {
        alt: 'Özel Proje Arayüzleri',
        src: media('ozel-proje-arayuzu-calismalarimiz.png'),
    },
]

export default function WebYazilimPage() {
    return (
        <ServicePage
            compact={false}
            heroImage={media('web-yazilim-banner.png')}
            heroStyle={{
                headline: 'medium',
                layout: 'tall',
                subtitle: 'accent',
            }}
            intro={
                <ImportanceSection
                    compact={false}
                    icons={BENEFIT_ICONS}
                    namespace="WebDevelopment"
                />
            }
            namespace="WebDevelopment"
            portfolio={PORTFOLIO}
            whyAcwIcons={[1, 2, 3, 4]}
        />
    )
}
