'use client'

import {
    faChevronLeft,
    faChevronRight,
} from '@fortawesome/free-solid-svg-icons'
import Image from 'next/image'
import { type ReactNode, useCallback, useState } from 'react'

import { FaIcon } from '@/components/ui/fa-icon'

import { FEATURED_LOGO_SIZE, type FeaturedBrand } from './featured-brands'
import { rotate } from './rotate'
import { useAutoAdvance } from './use-auto-advance'

const VISIBLE_TESTIMONIALS = 4

interface TestimonialsCarouselProps {
    heading: ReactNode
    isTr: boolean
    items: FeaturedBrand[]
}

const navButtonClass =
    'cursor-pointer rounded-lg border border-gray-300 bg-transparent p-2.5 text-gray-600 shadow-sm transition-all hover:bg-white hover:text-black active:scale-95'

export function TestimonialsCarousel({
    heading,
    isTr,
    items,
}: TestimonialsCarouselProps) {
    const [index, setIndex] = useState(0)
    const count = items.length
    const next = useCallback(() => {
        setIndex(prev => (prev + 1) % count)
    }, [count])
    const pauseHandlers = useAutoAdvance(next, 6000)

    return (
        <section
            className="relative w-full overflow-hidden bg-[#f4f5f5] py-14 text-black"
            {...pauseHandlers}>
            <div className="mx-auto max-w-7xl px-6 md:px-16">
                <div className="relative mb-8 flex flex-col items-center text-center">
                    {heading}

                    <div className="mt-4 flex items-center gap-2 md:absolute md:top-2 md:right-0">
                        <button
                            aria-label="Previous Testimonial"
                            className={navButtonClass}
                            onClick={() => {
                                setIndex(prev => (prev - 1 + count) % count)
                            }}
                            type="button">
                            <FaIcon
                                className="size-[18px]"
                                icon={faChevronLeft}
                            />
                        </button>
                        <button
                            aria-label="Next Testimonial"
                            className={navButtonClass}
                            onClick={next}
                            type="button">
                            <FaIcon
                                className="size-[18px]"
                                icon={faChevronRight}
                            />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {rotate(items, index)
                        .slice(0, VISIBLE_TESTIMONIALS)
                        .map((item, position) => (
                            <div
                                className={`group relative flex flex-col justify-between space-y-8 rounded-2xl border border-gray-200/60 bg-white p-8 shadow-sm ${
                                    position > 0 ? 'hidden lg:flex' : 'flex'
                                }`}
                                key={`slide-${index}-${position}`}
                                style={{
                                    animation:
                                        'fadeInSlide 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                                }}>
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
                        ))}
                </div>
            </div>
        </section>
    )
}
