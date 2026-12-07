'use client'

import type { ReactNode } from 'react'

import Autoplay from 'embla-carousel-autoplay'
import Image from 'next/image'

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel'

import { FEATURED_LOGO_SIZE, type FeaturedBrand } from './featured-brands'

interface TestimonialsCarouselProps {
    heading: ReactNode
    isTr: boolean
    items: FeaturedBrand[]
}

const navButtonClass =
    'static size-auto cursor-pointer rounded-lg border border-gray-300 bg-transparent p-2.5 text-gray-600 shadow-sm transition-all hover:bg-white hover:text-black active:scale-95 [&_svg]:size-[18px]'

export function TestimonialsCarousel({
    heading,
    isTr,
    items,
}: TestimonialsCarouselProps) {
    return (
        <section className="relative w-full overflow-hidden bg-[#f4f5f5] py-14 text-black">
            <Carousel
                className="mx-auto max-w-7xl px-6 md:px-16"
                opts={{ align: 'start', loop: true }}
                plugins={[
                    Autoplay({
                        delay: 6000,
                        stopOnFocusIn: true,
                        stopOnInteraction: false,
                        stopOnMouseEnter: true,
                    }),
                ]}>
                <div className="relative mb-8 flex flex-col items-center text-center">
                    {heading}

                    <div className="mt-4 flex items-center gap-2 md:absolute md:top-2 md:right-0">
                        <CarouselPrevious
                            aria-label="Previous Testimonial"
                            className={navButtonClass}
                            variant="ghost"
                        />
                        <CarouselNext
                            aria-label="Next Testimonial"
                            className={navButtonClass}
                            variant="ghost"
                        />
                    </div>
                </div>

                <CarouselContent className="-ml-6">
                    {items.map(item => (
                        <CarouselItem
                            className="flex pl-6 lg:basis-1/4"
                            key={item.name}>
                            <div className="group relative flex w-full flex-col justify-between space-y-8 rounded-2xl border border-gray-200/60 bg-white p-8 shadow-sm">
                                <div className="space-y-3">
                                    <span className="font-serif text-3xl leading-none text-gray-300 select-none">
                                        “
                                    </span>
                                    <p className="-mt-4 text-xs leading-relaxed text-gray-700 md:text-sm">
                                        {isTr ? item.quoteTr : item.quoteEn}
                                    </p>
                                </div>

                                <div className="flex h-12 items-center justify-center border-t border-gray-100 pt-6">
                                    <Image
                                        alt={item.name}
                                        className="h-auto max-w-[110px] object-cover opacity-75 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                                        height={FEATURED_LOGO_SIZE}
                                        src={item.logo}
                                        width={FEATURED_LOGO_SIZE}
                                    />
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        </section>
    )
}
