'use client'

import Image from 'next/image'
import { type ReactNode, useCallback, useState } from 'react'

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel'

import { type WorkItem, WorkLightbox } from './work-lightbox'

interface WorksCarouselProps {
    heading: ReactNode
    isTr: boolean
    works: WorkItem[]
}

const navButtonClass =
    'static size-auto cursor-pointer rounded-lg border border-gray-300 bg-transparent p-2.5 text-gray-600 shadow-sm transition-all hover:bg-white hover:text-black active:scale-95 [&_svg]:size-[18px]'

export function WorksCarousel({ heading, isTr, works }: WorksCarouselProps) {
    const [selected, setSelected] = useState<null | WorkItem>(null)
    const close = useCallback(() => {
        setSelected(null)
    }, [])

    return (
        <>
            <Carousel
                className="mx-auto max-w-7xl px-6 md:px-16"
                opts={{ align: 'start', loop: true }}>
                <div className="relative mb-6 flex flex-col items-center text-center">
                    {heading}

                    <div className="mt-4 flex items-center gap-2 md:absolute md:top-1 md:right-0">
                        <CarouselPrevious
                            aria-label="Previous Work"
                            className={navButtonClass}
                            variant="ghost"
                        />
                        <CarouselNext
                            aria-label="Next Work"
                            className={navButtonClass}
                            variant="ghost"
                        />
                    </div>
                </div>

                <CarouselContent className="-ml-6 pt-3">
                    {works.map(work => (
                        <CarouselItem
                            className="pl-6 md:basis-1/3 lg:basis-1/5"
                            key={work.title}>
                            <div className="group relative flex h-full cursor-pointer flex-col justify-between space-y-3">
                                <button
                                    aria-haspopup="dialog"
                                    aria-label={work.title}
                                    className="absolute inset-0 z-10 cursor-pointer rounded-xl"
                                    onClick={() => {
                                        setSelected(work)
                                    }}
                                    type="button"
                                />
                                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-200">
                                    <Image
                                        alt={work.title}
                                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                        fill
                                        sizes="(min-width: 1280px) 220px, (min-width: 1024px) 18vw, (min-width: 768px) 33vw, 100vw"
                                        src={work.image}
                                    />
                                </div>
                                <div className="space-y-0.5">
                                    <span className="text-[10px] font-bold tracking-wider text-gray-500 uppercase">
                                        {isTr ? work.tagTr : work.tagEn}
                                    </span>
                                    <h3 className="text-base font-extrabold text-[#111111] transition-colors group-hover:text-[#b89f00]">
                                        {work.title}
                                    </h3>
                                    <p className="line-clamp-2 text-xs leading-relaxed text-gray-600">
                                        {isTr ? work.descTr : work.descEn}
                                    </p>
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>

            {selected && (
                <WorkLightbox isTr={isTr} onClose={close} work={selected} />
            )}
        </>
    )
}
