'use client'

import { media } from '@/components/service-page/service-media'
import { ServicePage } from '@/components/service-page/service-page'

import { GraphicIntro } from './graphic-intro'

const PORTFOLIO = [
    { alt: 'Portfolio', src: media('section5-img-1.png') },
    { alt: 'Portfolio', src: media('section5-img-2.png') },
    { alt: 'Portfolio', src: media('section5-img-3.png') },
    { alt: 'Portfolio', src: media('section5-img-4.png') },
    { alt: 'Portfolio', src: media('section5-img-5.png') },
    { alt: 'Portfolio', src: media('section5-img-6.png') },
    { alt: 'Portfolio', src: media('section5-img-7.png') },
    { alt: 'Portfolio', src: media('section5-img-8.png') },
]

export default function GrafikTasarimPage() {
    return (
        <ServicePage
            compact={true}
            heroImage={media('grafik-tasarim-slider.png')}
            heroStyle={{
                headline: 'medium',
                layout: 'offset',
                subtitle: 'split',
            }}
            intro={<GraphicIntro />}
            namespace="GraphicDesign"
            portfolio={PORTFOLIO}
            roomyServices
            whyAcwIcons={[1, 2, 3, 4]}
        />
    )
}
