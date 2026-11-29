'use client'

import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'

import type { Locale } from '@/i18n/routing'
import type { PostMeta } from '@/lib/blog/blog.types'

import { Link } from '@/i18n/navigation'
import { formatDate } from '@/lib/utils'

interface PostCardProps {
    post: PostMeta
}

export function PostCard({ post }: PostCardProps) {
    const locale = useLocale() as Locale
    const t = useTranslations('blog')

    return (
        <Link
            className="group shadow-ink-900/5 block overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            href={`/blog/${post.slug}`}>
            <div className="bg-ink-900 relative h-[250px] overflow-hidden">
                {post.cover ? (
                    <Image
                        alt={post.title}
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        src={post.cover}
                    />
                ) : (
                    <div className="font-display text-brand grid h-full place-items-center text-2xl font-bold">
                        ACW
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                <time
                    className="absolute right-4 bottom-5 text-xs text-white/80"
                    dateTime={post.date}>
                    {formatDate(post.date, locale)}
                </time>

                <div className="absolute inset-x-0 bottom-0 p-4">
                    {post.categoryNames[0] && (
                        <span className="text-brand text-xs font-semibold tracking-wide uppercase">
                            {post.categoryNames[0]}
                        </span>
                    )}
                    <h3 className="mt-1.5 line-clamp-2 text-sm leading-snug font-bold text-white">
                        {post.title}
                    </h3>
                    <span className="border-brand mt-3 inline-flex items-center border-b-2 pb-0.5 text-xs text-white transition-transform group-hover:translate-x-0.5">
                        {t('readNow')}
                    </span>
                </div>
            </div>
        </Link>
    )
}
