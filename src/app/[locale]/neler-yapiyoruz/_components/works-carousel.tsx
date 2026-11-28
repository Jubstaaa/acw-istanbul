'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { type ReactNode, useCallback, useState } from 'react'

import { rotate } from './rotate'
import { type WorkItem, WorkLightbox } from './work-lightbox'

interface WorksCarouselProps {
    heading: ReactNode
    isTr: boolean
    works: WorkItem[]
}

const navButtonClass =
    'cursor-pointer rounded-lg border border-gray-300 bg-transparent p-2.5 text-gray-600 shadow-sm transition-all hover:bg-white hover:text-black active:scale-95'

export function WorksCarousel({ heading, isTr, works }: WorksCarouselProps) {
    const [index, setIndex] = useState(0)
    const [selected, setSelected] = useState<null | WorkItem>(null)
    const close = useCallback(() => {
        setSelected(null)
    }, [])
    const count = works.length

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
                                setIndex(prev => (prev - 1 + count) % count)
                            }}
                            type="button">
                            <ChevronLeft size={18} />
                        </button>
                        <button
                            aria-label="Next Work"
                            className={navButtonClass}
                            onClick={() => {
                                setIndex(prev => (prev + 1) % count)
                            }}
                            type="button">
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-x-6 gap-y-10 pt-3 md:grid-cols-3 lg:grid-cols-5">
                    {rotate(works, index).map((work, position) => (
                        <div
                            className={`group relative flex cursor-pointer flex-col justify-between space-y-3 ${
                                position > 0 ? 'hidden lg:flex' : 'flex'
                            }`}
                            key={`work-${index}-${position}`}
                            style={{
                                animation:
                                    'fadeInSlide 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                            }}>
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
                    ))}
                </div>
            </div>

            {selected && (
                <WorkLightbox isTr={isTr} onClose={close} work={selected} />
            )}
        </>
    )
}
