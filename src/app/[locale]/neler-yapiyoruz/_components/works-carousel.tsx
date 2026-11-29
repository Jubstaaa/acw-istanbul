'use client'

import {
    faChevronLeft,
    faChevronRight,
} from '@fortawesome/free-solid-svg-icons'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import { type ReactNode, useCallback, useState } from 'react'

import { FaIcon } from '@/components/ui/fa-icon'

import { type WorkItem, WorkLightbox } from './work-lightbox'

interface WorksCarouselProps {
    heading: ReactNode
    isTr: boolean
    works: WorkItem[]
}

const navButtonClass =
    'cursor-pointer rounded-lg border border-gray-300 bg-transparent p-2.5 text-gray-600 shadow-sm transition-all hover:bg-white hover:text-black active:scale-95'

export function WorksCarousel({ heading, isTr, works }: WorksCarouselProps) {
    const [viewport, embla] = useEmblaCarousel({
        align: 'start',
        loop: true,
    })
    const [selected, setSelected] = useState<null | WorkItem>(null)
    const close = useCallback(() => {
        setSelected(null)
    }, [])

    return (
        <>
            <div className="mx-auto max-w-7xl px-6 md:px-16">
                <div className="relative mb-6 flex flex-col items-center text-center">
                    {heading}

                    <div className="mt-4 flex items-center gap-2 md:absolute md:top-1 md:right-0">
                        <button
                            aria-label="Previous Work"
                            className={navButtonClass}
                            onClick={() => {
                                embla?.scrollPrev()
                            }}
                            type="button">
                            <FaIcon
                                className="size-[18px]"
                                icon={faChevronLeft}
                            />
                        </button>
                        <button
                            aria-label="Next Work"
                            className={navButtonClass}
                            onClick={() => {
                                embla?.scrollNext()
                            }}
                            type="button">
                            <FaIcon
                                className="size-[18px]"
                                icon={faChevronRight}
                            />
                        </button>
                    </div>
                </div>

                <div className="overflow-hidden pt-3" ref={viewport}>
                    <div className="-ml-6 flex">
                        {works.map(work => (
                            <div
                                className="min-w-0 flex-[0_0_100%] pl-6 md:flex-[0_0_33.3333%] lg:flex-[0_0_20%]"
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
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {selected && (
                <WorkLightbox isTr={isTr} onClose={close} work={selected} />
            )}
        </>
    )
}
