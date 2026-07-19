'use client'

import { useEffect, useState } from 'react'

import Image from 'next/image'

import { AnimatePresence, motion } from 'framer-motion'

import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import type { PostMeta } from '@/lib/blog'
import { cn } from '@/lib/utils'

// Old WP theme's `#category-random-carousel` — one featured post per category,
// auto-rotating with dot navigation, 480px tall. Reimplemented with Tailwind +
// framer-motion (no OWL Carousel JS), following the same rotation pattern as the
// homepage hero's quote slider (`components/sections/hero.tsx`).
export function FeaturedCarousel({
    locale,
    posts,
}: {
    locale: Locale
    posts: PostMeta[]
}) {
    const [i, setI] = useState(0)

    useEffect(() => {
        if (posts.length < 2) return
        const id = setInterval(() => setI(v => (v + 1) % posts.length), 5000)
        return () => clearInterval(id)
    }, [posts.length])

    if (posts.length === 0) return null
    const post = posts[i]

    return (
        <div className="relative mb-5 h-[480px] overflow-hidden">
            <AnimatePresence initial={false}>
                <motion.div
                    key={post.slug}
                    animate={{ x: 0 }}
                    className="absolute inset-0"
                    exit={{ x: '-100%' }}
                    initial={{ x: '100%' }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                    <Link
                        className="group relative block h-full w-full"
                        href={`/blog/${post.slug}`}>
                        {post.cover ? (
                            <Image
                                fill
                                alt={post.title}
                                className="object-cover"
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
                                <span className="text-brand text-[14px] leading-[16px] uppercase">
                                    {post.categoryNames[0]}
                                </span>
                            )}
                            <h2 className="mt-2 text-[16px] font-bold text-white md:text-xl">
                                {post.title}
                            </h2>
                            <span className="border-brand mt-4 inline-flex items-center gap-1 border-b-2 pb-0.5 text-sm text-white transition-transform group-hover:translate-x-0.5">
                                {locale === 'tr' ? 'Hemen İncele' : 'Read now'}
                            </span>
                        </div>
                    </Link>
                </motion.div>
            </AnimatePresence>

            {posts.length > 1 && (
                // Legacy owl dots — stacked vertically, centered on the right edge.
                <div className="absolute top-[25%] right-10 z-10 flex flex-col gap-2.5">
                    {posts.map((p, idx) => (
                        <button
                            key={p.slug}
                            aria-current={idx === i}
                            aria-label={`${idx + 1}`}
                            type="button"
                            className={cn(
                                'size-2.5 rounded-full transition-colors',
                                idx === i
                                    ? 'bg-[#ffe900]'
                                    : 'bg-white/70 hover:bg-white'
                            )}
                            onClick={() => setI(idx)}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}
