'use client'

import { media } from '@/components/service-page/service-media'
import { ServicePage } from '@/components/service-page/service-page'
import { ImportanceSection } from '@/components/service-page/service-sections'

const BENEFIT_ICONS = [
    [
        'M12 15l2 5m-2-5l-2 5m2-5v-6a2 2 0 10-4 0v6m4 0h4a2 2 0 100-4h-4m-4 4H4a2 2 0 110-4h4',
    ],
    [
        'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z',
        'M15 11a3 3 0 11-6 0 3 3 0 016 0z',
    ],
    [
        'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
    ],
    [
        'M15 12a3 3 0 11-6 0 3 3 0 016 0z',
        'M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z',
    ],
    ['M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'],
]

const PORTFOLIO = [
    { alt: 'Lansman Etkinlikleri', src: media('lansman-calismalarimiz.png') },
    {
        alt: 'Basın Toplantıları',
        src: media('basin-toplantilari-calismalarimiz.png'),
    },
    {
        alt: 'Kurumsal Organizasyonlar',
        src: media('kurumsal-organizasyonlar-calismalarimiz.png'),
    },
    {
        alt: 'Davet Konseptleri',
        src: media('davet-konseptleri-calismalarimiz.png'),
    },
    {
        alt: 'Marka Lansmanları',
        src: media('marka-lansmanlari-calismalarimiz.png'),
    },
    {
        alt: 'Sahne & Alan Kurulumları',
        src: media('sahne-ve-alan-calismalarimiz.png'),
    },
    {
        alt: 'Medya Çalışmaları',
        src: media('medya-calismalari-calismalarimiz.png'),
    },
    {
        alt: 'Etkinlik Sonrası Raporlar',
        src: media('etkinik-sonrasi-raporlar-calismalarimiz.png'),
    },
]

export default function PrOrganizasyonPage() {
    return (
        <ServicePage
            compact={false}
            heroImage={media('pr-organizasyon.png')}
            heroStyle={{
                headline: 'large',
                layout: 'tall',
                subtitle: 'accent',
            }}
            intro={
                <ImportanceSection
                    compact={false}
                    icons={BENEFIT_ICONS}
                    namespace="PrOrganizasyon"
                />
            }
            namespace="PrOrganizasyon"
            portfolio={PORTFOLIO}
            whyAcwIcons={[1, 4, 3, 10]}
        />
    )
}
