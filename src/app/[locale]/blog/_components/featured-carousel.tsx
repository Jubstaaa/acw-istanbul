'use client'

import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel, {
    type UseEmblaCarouselType,
} from 'embla-carousel-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, useState } from 'react'

import type { PostMeta } from '@/lib/blog/blog.types'

import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

interface FeaturedCarouselProps {
    posts: PostMeta[]
}

const AUTOPLAY_MS = 5000
const FIRST_INTERACTIONS = ['keydown', 'pointerdown', 'scroll', 'touchstart']

export function FeaturedCarousel({ posts }: FeaturedCarouselProps) {
    const t = useTranslations('blog')
    const multiple = posts.length > 1
    const [viewport, embla] = useEmblaCarousel(
        { duration: 40, loop: multiple },
        multiple ? [autoplay()] : []
    )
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
        <div
            className="relative mb-5 h-[480px] overflow-hidden rounded-2xl"
            ref={viewport}>
            <div className="flex h-full">
                {posts.map((post, idx) => (
                    <div
                        className="relative h-full min-w-0 flex-[0_0_100%]"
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
                    </div>
                ))}
            </div>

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
        </div>
    )
}

function autoplay() {
    return Autoplay({
        delay: AUTOPLAY_MS,
        playOnInit: false,
        stopOnInteraction: false,
    })
}

function usePlayOnFirstInteraction(embla: UseEmblaCarouselType[1]): void {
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
