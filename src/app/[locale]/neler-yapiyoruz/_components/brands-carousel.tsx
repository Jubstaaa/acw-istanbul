'use client'

import {
    faChevronLeft,
    faChevronRight,
} from '@fortawesome/free-solid-svg-icons'
import Image from 'next/image'
import { useCallback, useState } from 'react'

import { FaIcon } from '@/components/ui/fa-icon'

import type { BrandLogo } from './brand-order'

import { FEATURED_LOGO_SIZE } from './featured-brands'
import { useAutoAdvance } from './use-auto-advance'

const SLIDE_WIDTH_PX = 180
const VISIBLE_LOGOS = 3

interface BrandsCarouselProps {
    brands: BrandLogo[]
    title: string
}

export function BrandsCarousel({ brands, title }: BrandsCarouselProps) {
    const [index, setIndex] = useState(0)
    const positions = Math.max(1, brands.length - VISIBLE_LOGOS)

    const next = useCallback(() => {
        setIndex(prev => (prev + 1) % positions)
    }, [positions])
    const previous = () => {
        setIndex(prev => (prev - 1 + positions) % positions)
    }
    const pauseHandlers = useAutoAdvance(next, 3500)

    return (
        <section
            className="w-full border-b border-gray-100 bg-white py-5 text-black"
            {...pauseHandlers}>
            <div className="mx-auto max-w-7xl px-6 md:px-16">
                <div className="mb-5">
                    <p className="text-2xl font-bold tracking-[0em] text-[#111111] uppercase md:text-2xl">
                        {title}
                    </p>
                </div>

                <div className="group relative flex items-center">
                    <button
                        aria-label="Previous Brand"
                        className="absolute left-[-30px] z-10 cursor-pointer rounded border border-gray-200 bg-white p-2 text-gray-400 shadow-sm transition-all hover:bg-gray-50 hover:text-black active:scale-95 md:left-[-45px]"
                        onClick={previous}
                        type="button">
                        <FaIcon className="size-5" icon={faChevronLeft} />
                    </button>

                    <div className="w-full overflow-hidden py-[5px]">
                        <div
                            className="flex items-center gap-8 transition-transform duration-700 ease-out md:gap-16"
                            style={{
                                transform: `translateX(-${index * SLIDE_WIDTH_PX}px)`,
                            }}>
                            {brands.map(brand => (
                                <div
                                    className="flex h-[60px] w-[150px] shrink-0 items-center justify-center opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                                    key={brand.name}>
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
                            ))}
                        </div>
                    </div>

                    <button
                        aria-label="Next Brand"
                        className="absolute right-[-30px] z-10 cursor-pointer rounded border border-gray-200 bg-white p-2 text-gray-400 shadow-sm transition-all hover:bg-gray-50 hover:text-black active:scale-95 md:right-[-45px]"
                        onClick={next}
                        type="button">
                        <FaIcon className="size-5" icon={faChevronRight} />
                    </button>
                </div>
            </div>
        </section>
    )
}
