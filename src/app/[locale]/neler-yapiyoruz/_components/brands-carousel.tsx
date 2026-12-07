'use client'

import Autoplay from 'embla-carousel-autoplay'
import Image from 'next/image'

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel'

import type { BrandLogo } from './brand-order'

import { FEATURED_LOGO_SIZE } from './featured-brands'

interface BrandsCarouselProps {
    brands: BrandLogo[]
    title: string
}

const navButtonClass =
    'inset-y-auto my-0 size-auto cursor-pointer rounded border border-gray-200 bg-white p-2 text-gray-400 shadow-sm transition-all hover:bg-gray-50 hover:text-black active:scale-95 [&_svg]:size-5'

export function BrandsCarousel({ brands, title }: BrandsCarouselProps) {
    return (
        <section className="w-full border-b border-gray-100 bg-white py-5 text-black">
            <div className="mx-auto max-w-7xl px-6 md:px-16">
                <div className="mb-5">
                    <p className="text-2xl font-bold tracking-[0em] text-[#111111] uppercase md:text-2xl">
                        {title}
                    </p>
                </div>

                <Carousel
                    className="group flex items-center"
                    opts={{ align: 'start', duration: 35, loop: true }}
                    plugins={[
                        Autoplay({
                            delay: 3500,
                            stopOnFocusIn: true,
                            stopOnInteraction: false,
                            stopOnMouseEnter: true,
                        }),
                    ]}>
                    <CarouselPrevious
                        aria-label="Previous Brand"
                        className={`${navButtonClass} left-[-30px] z-10 md:left-[-45px]`}
                        variant="ghost"
                    />

                    <div className="w-full py-[5px]">
                        <CarouselContent className="-ml-8 items-center md:-ml-16">
                            {brands.map(brand => (
                                <CarouselItem
                                    className="basis-auto pl-8 md:pl-16"
                                    key={brand.name}>
                                    <div className="flex h-[60px] w-[150px] items-center justify-center opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0">
                                        {brand.src && (
                                            <Image
                                                alt={brand.name}
                                                className="h-auto max-w-[110px] object-contain"
                                                height={FEATURED_LOGO_SIZE}
                                                loading="eager"
                                                src={brand.src}
                                                width={FEATURED_LOGO_SIZE}
                                            />
                                        )}
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                    </div>

                    <CarouselNext
                        aria-label="Next Brand"
                        className={`${navButtonClass} right-[-30px] z-10 md:right-[-45px]`}
                        variant="ghost"
                    />
                </Carousel>
            </div>
        </section>
    )
}
