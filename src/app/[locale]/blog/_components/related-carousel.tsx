'use client'

import { useRef } from 'react'

import {
    faChevronLeft,
    faChevronRight,
} from '@fortawesome/free-solid-svg-icons'
import { useTranslations } from 'next-intl'

import { PostCard } from '@/app/[locale]/blog/_components/post-card'
import { FaIcon } from '@/components/ui/fa-icon'
import type { PostMeta } from '@/lib/blog/blog'

interface RelatedCarouselProps {
    posts: PostMeta[]
}

export function RelatedCarousel({ posts }: RelatedCarouselProps) {
    const t = useTranslations('blog')
    const tCommon = useTranslations('common')
    const ref = useRef<HTMLDivElement>(null)

    const scrollBy = (dir: 1 | -1) => {
        const el = ref.current
        if (!el) return
        el.scrollBy({ behavior: 'smooth', left: dir * (el.clientWidth * 0.8) })
    }

    return (
        <section className="mt-14">
            <div className="mb-6 flex items-center justify-between gap-4">
                <h3 className="text-ink-900 text-lg font-bold">
                    {tCommon('relatedPosts')}
                </h3>
                <div className="flex gap-2">
                    <button
                        aria-label={t('prev')}
                        className="bg-ink-50 text-ink-600 hover:bg-brand hover:text-ink-900 rounded-full px-4 py-1.5 text-sm transition-colors"
                        type="button"
                        onClick={() => scrollBy(-1)}>
                        <FaIcon className="size-4" icon={faChevronLeft} />
                    </button>
                    <button
                        aria-label={t('next')}
                        className="bg-ink-50 text-ink-600 hover:bg-brand hover:text-ink-900 rounded-full px-4 py-1.5 text-sm transition-colors"
                        type="button"
                        onClick={() => scrollBy(1)}>
                        <FaIcon className="size-4" icon={faChevronRight} />
                    </button>
                </div>
            </div>
            <div
                ref={ref}
                className="flex snap-x snap-mandatory [scrollbar-width:none] gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                {posts.map(post => (
                    <div
                        key={post.slug}
                        className="w-[280px] shrink-0 snap-start sm:w-[300px]">
                        <PostCard post={post} />
                    </div>
                ))}
            </div>
        </section>
    )
}
