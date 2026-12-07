'use client'

import { useTranslations } from 'next-intl'

import type { PostMeta } from '@/lib/blog/blog.types'

import { PostCard } from '@/app/[locale]/blog/_components/post-card'
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel'

const navButtonClass =
    'static h-auto w-auto bg-ink-50 px-4 py-1.5 text-sm font-normal text-ink-600 transition-colors hover:bg-brand hover:text-ink-900 [&_svg]:size-4'

interface RelatedCarouselProps {
    posts: PostMeta[]
}

export function RelatedCarousel({ posts }: RelatedCarouselProps) {
    const t = useTranslations('blog')
    const tCommon = useTranslations('common')
    return (
        <Carousel
            className="mt-14"
            opts={{ align: 'start', slidesToScroll: 'auto' }}>
            <div className="mb-6 flex items-center justify-between gap-4">
                <h3 className="text-ink-900 text-lg font-bold">
                    {tCommon('relatedPosts')}
                </h3>
                <div className="flex gap-2">
                    <CarouselPrevious
                        aria-label={t('prev')}
                        className={navButtonClass}
                        variant="ghost"
                    />
                    <CarouselNext
                        aria-label={t('next')}
                        className={navButtonClass}
                        variant="ghost"
                    />
                </div>
            </div>
            <CarouselContent className="-ml-5 pb-2">
                {posts.map(post => (
                    <CarouselItem
                        className="basis-[300px] pl-5 sm:basis-[320px]"
                        key={post.slug}>
                        <PostCard post={post} />
                    </CarouselItem>
                ))}
            </CarouselContent>
        </Carousel>
    )
}
