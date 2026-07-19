'use client'

import { useRef } from 'react'
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'
import type { Locale } from '@/i18n/routing'
import { FaIcon } from '@/components/ui/fa-icon'
import type { PostMeta } from '@/lib/blog'
import { PostCard } from './post-card'

// Legacy #digermakale-carousel — a horizontally scrollable strip of related
// posts with prev/next pill arrows in the top-right.
export function RelatedCarousel({ posts, locale, title }: { posts: PostMeta[]; locale: Locale; title: string }) {
    const ref = useRef<HTMLDivElement>(null)

    const scrollBy = (dir: 1 | -1) => {
        const el = ref.current
        if (!el) return
        el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: 'smooth' })
    }

    return (
        <section className="mt-14">
            <div className="mb-6 flex items-center justify-between gap-4">
                <h3 className="text-lg font-bold text-[#24282b]">{title}</h3>
                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={() => scrollBy(-1)}
                        aria-label={locale === 'en' ? 'Previous' : 'Önceki'}
                        className="rounded-[15px] bg-[#efefef] px-4 py-1.5 text-[13px] text-[#494949] transition-colors hover:bg-[#ffe900] hover:text-[#1a1818]"
                    >
                        <FaIcon icon={faChevronLeft} className="size-4" />
                    </button>
                    <button
                        type="button"
                        onClick={() => scrollBy(1)}
                        aria-label={locale === 'en' ? 'Next' : 'Sonraki'}
                        className="rounded-[15px] bg-[#efefef] px-4 py-1.5 text-[13px] text-[#494949] transition-colors hover:bg-[#ffe900] hover:text-[#1a1818]"
                    >
                        <FaIcon icon={faChevronRight} className="size-4" />
                    </button>
                </div>
            </div>
            <div
                ref={ref}
                className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {posts.map((post) => (
                    <div key={post.slug} className="w-[280px] shrink-0 snap-start sm:w-[300px]">
                        <PostCard post={post} locale={locale} />
                    </div>
                ))}
            </div>
        </section>
    )
}
