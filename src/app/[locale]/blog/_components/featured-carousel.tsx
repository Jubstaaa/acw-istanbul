'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, useState } from 'react'

import type { PostMeta } from '@/lib/blog/blog.types'

import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

interface FeaturedCarouselProps {
    posts: PostMeta[]
}

export function FeaturedCarousel({ posts }: FeaturedCarouselProps) {
    const t = useTranslations('blog')
    const [i, setI] = useState(0)

    useEffect(() => {
        if (posts.length < 2) return
        const id = setInterval(() => {
            setI(v => (v + 1) % posts.length)
        }, 5000)
        return () => {
            clearInterval(id)
        }
    }, [posts.length])

    if (posts.length === 0) return null
    const post = posts[i]
    if (!post) return null

    return (
        <div className="relative mb-5 h-[480px] overflow-hidden rounded-2xl">
            <AnimatePresence initial={false}>
                <motion.div
                    animate={{ x: 0 }}
                    className="absolute inset-0"
                    exit={{ x: '-100%' }}
                    initial={{ x: '100%' }}
                    key={post.slug}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                    <Link
                        className="group relative block h-full w-full"
                        href={`/blog/${post.slug}`}>
                        {post.cover ? (
                            <Image
                                alt={post.title}
                                className="object-cover"
                                fill
                                priority={i === 0}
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
                </motion.div>
            </AnimatePresence>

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
                                setI(idx)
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
