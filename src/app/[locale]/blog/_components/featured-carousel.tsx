'use client'

import { cn } from 'cn'
import Autoplay from 'embla-carousel-autoplay'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, useState } from 'react'

import type { PostMeta } from '@/lib/blog/blog.types'

import {
    Carousel,
    type CarouselApi,
    CarouselContent,
    CarouselItem,
} from '@/components/ui/carousel'
import { Link } from '@/i18n/navigation'

interface FeaturedCarouselProps {
    posts: PostMeta[]
}

const AUTOPLAY_MS = 5000
const FIRST_INTERACTIONS = ['keydown', 'pointerdown', 'scroll', 'touchstart']

export function FeaturedCarousel({ posts }: FeaturedCarouselProps) {
    const t = useTranslations('blog')
    const multiple = posts.length > 1
    const [embla, setEmbla] = useState<CarouselApi>()
    const [i, setI] = useState(0)

    usePlayOnFirstInteraction(embla)

    useEffect(() => {
        if (!embla) return
        const sync = () => {
            setI(embla.selectedScrollSnap())
        }
        embla.on('select', sync)
        return () => {
            embla.off('select', sync)
        }
    }, [embla])

    if (posts.length === 0) return null

    return (
        <Carousel
            className="mb-5 h-[480px] overflow-hidden rounded-2xl *:data-[slot=carousel-content]:h-full"
            opts={{ duration: 40, loop: multiple }}
            plugins={multiple ? [autoplay()] : []}
            setApi={setEmbla}>
            <CarouselContent className="ml-0 h-full">
                {posts.map((post, idx) => (
                    <CarouselItem
                        className="relative h-full pl-0"
                        key={post.slug}>
                        <Link
                            className="group relative block h-full w-full"
                            href={`/blog/${post.slug}`}>
                            {post.cover ? (
                                <Image
                                    alt={post.title}
                                    className="object-cover"
                                    fill
                                    priority={idx === 0}
                                    sizes="(max-width: 1024px) 100vw, 912px"
                                    src={post.cover}
                                />
                            ) : (
                                <div className="bg-ink-900 h-full w-full" />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                            <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
                                {post.categoryNames[0] && (
                                    <span className="text-brand text-sm font-semibold tracking-wide uppercase">
                                        {post.categoryNames[0]}
                                    </span>
                                )}
                                <h2 className="mt-2 text-base font-bold text-white md:text-xl">
                                    {post.title}
                                </h2>
                                <span className="border-brand mt-4 inline-flex items-center gap-1 border-b-2 pb-0.5 text-sm text-white transition-transform group-hover:translate-x-0.5">
                                    {t('readNow')}
                                </span>
                            </div>
                        </Link>
                    </CarouselItem>
                ))}
            </CarouselContent>

            {posts.length > 1 && (
                <div className="absolute top-[25%] right-10 z-10 flex flex-col gap-0.5">
                    {posts.map((p, idx) => (
                        <button
                            aria-current={idx === i}
                            aria-label={t('slideOf', {
                                n: idx + 1,
                                total: posts.length,
                            })}
                            className="group/dot grid size-6 place-items-center rounded-full"
                            key={p.slug}
                            onClick={() => {
                                embla?.scrollTo(idx)
                            }}
                            type="button">
                            <span
                                aria-hidden="true"
                                className={cn(
                                    'size-2.5 rounded-full transition-colors',
                                    idx === i
                                        ? 'bg-brand'
                                        : 'bg-white/70 group-hover/dot:bg-white'
                                )}
                            />
                        </button>
                    ))}
                </div>
            )}
        </Carousel>
    )
}

function autoplay() {
    return Autoplay({
        delay: AUTOPLAY_MS,
        playOnInit: false,
        stopOnInteraction: false,
    })
}

function usePlayOnFirstInteraction(embla: CarouselApi): void {
    useEffect(() => {
        const autoplay = embla?.plugins().autoplay
        if (!autoplay) return
        const start = () => {
            autoplay.play()
            stop()
        }
        function stop() {
            for (const event of FIRST_INTERACTIONS)
                window.removeEventListener(event, start)
        }
        for (const event of FIRST_INTERACTIONS)
            window.addEventListener(event, start, { passive: true })
        return stop
    }, [embla])
}
