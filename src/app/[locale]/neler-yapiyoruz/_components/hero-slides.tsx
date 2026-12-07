'use client'

import { type ReactNode, useState } from 'react'

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

export interface HeroSlide {
    descriptionEn: string
    descriptionTr: string
    id: string
    titleLine1En: string
    titleLine1Tr: string
    titleLine2En: string
    titleLine2Tr: string
    topTagEn: string
    topTagTr: string
}

interface HeroSlidesProps {
    children: ReactNode
    isTr: boolean
    slides: HeroSlide[]
}

export function HeroSlides({ children, isTr, slides }: HeroSlidesProps) {
    const [activeIndex, setActiveIndex] = useState(0)
    const slide = slides[activeIndex] ?? slides[0]
    if (!slide) return null

    return (
        <>
            <ToggleGroup
                aria-label={isTr ? 'Slaytlar' : 'Slides'}
                className="hidden w-auto flex-col gap-6 rounded-none text-sm font-semibold select-none lg:col-span-1 lg:flex"
                onValueChange={value => {
                    const index = slides.findIndex(item => item.id === value)
                    if (index >= 0) setActiveIndex(index)
                }}
                orientation="vertical"
                type="single"
                value={slide.id}>
                {slides.map(item => (
                    <ToggleGroupItem
                        className="group cursor-pointer space-x-3"
                        key={item.id}
                        value={item.id}>
                        {item.id === slide.id ? (
                            <span className="flex items-center space-x-2">
                                <span className="h-[2px] w-6 bg-[#FFDE00]"></span>
                                <span className="text-base font-bold text-[#FFDE00]">
                                    {item.id}
                                </span>
                            </span>
                        ) : (
                            <span className="pl-8 text-gray-500 transition-colors group-hover:text-gray-300">
                                {item.id}
                            </span>
                        )}
                    </ToggleGroupItem>
                ))}
            </ToggleGroup>

            <div className="max-w-4xl space-y-6 transition-all duration-500 lg:col-span-11">
                <div className="inline-block text-xs font-bold tracking-widest text-[#FFDE00] uppercase">
                    {isTr ? slide.topTagTr : slide.topTagEn}
                </div>

                <div className="space-y-1">
                    <h1 className="text-4xl leading-tight font-extrabold tracking-tight text-white uppercase drop-shadow-md md:text-5xl lg:text-6xl">
                        {isTr ? slide.titleLine1Tr : slide.titleLine1En}
                    </h1>
                    <div className="text-4xl leading-tight font-extrabold tracking-tight text-[#FFDE00] uppercase drop-shadow-md md:text-5xl lg:text-5xl">
                        {isTr ? slide.titleLine2Tr : slide.titleLine2En}
                    </div>
                </div>

                <p className="max-w-2xl pt-2 text-sm leading-relaxed whitespace-pre-line text-gray-300 drop-shadow md:text-base">
                    {isTr ? slide.descriptionTr : slide.descriptionEn}
                </p>

                {children}
            </div>
        </>
    )
}
