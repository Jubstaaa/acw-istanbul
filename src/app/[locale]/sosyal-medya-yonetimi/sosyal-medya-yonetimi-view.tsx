'use client'

import { media } from '@/components/service-page/service-media'
import { ServicePage } from '@/components/service-page/service-page'
import { ImportanceSection } from '@/components/service-page/service-sections'

const BENEFIT_ICONS = [
    [
        'M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10',
    ],
    [
        'M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z',
    ],
    [
        'M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z',
    ],
    [
        'M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25',
    ],
    [
        'M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.657 0 1.208.53 1.119 1.243z',
    ],
]

const PORTFOLIO = [
    { alt: 'Instagram Post', src: media('sections-img-1.png') },
    { alt: 'Carousel', src: media('sections-img-2.png') },
    { alt: 'Story', src: media('sections-img-3.png') },
    { alt: 'Reklam Görseli', src: media('sections-img-4.png') },
    { alt: 'Reels Kapak', src: media('sections-img-5.png') },
    { alt: 'LinkedIn', src: media('sections-img-6.png') },
    { alt: 'Kampanya Duyuru', src: media('sections-img-7.png') },
    { alt: 'Sosyal Medya Tasarım Setleri', src: media('sections-img-8.png') },
]

export default function SosyalMedyaYonetimiPage() {
    return (
        <ServicePage
            compact={true}
            heroImage={media('sosyal-medya-tasarimi-slider.png')}
            heroStyle={{
                headline: 'medium',
                layout: 'tall',
                subtitle: 'split',
            }}
            intro={
                <ImportanceSection
                    compact={true}
                    icons={BENEFIT_ICONS}
                    namespace="SocialMedia"
                />
            }
            namespace="SocialMedia"
            portfolio={PORTFOLIO}
            whyAcwIcons={[1, 2, 3, 4]}
        />
    )
}
