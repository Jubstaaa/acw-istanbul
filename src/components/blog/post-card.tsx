import Image from 'next/image'

import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import type { PostMeta } from '@/lib/blog'
import { formatDate } from '@/lib/utils'

// Legacy WP list card — fixed 250px image, sharp corners, category + title +
// "Hemen İncele" overlaid, and the date tucked into the image's bottom-right.
export function PostCard({ locale, post }: { locale: Locale; post: PostMeta }) {
    return (
        <Link
            className="group block bg-white p-2.5 shadow-[0_0_4px_#c0bfbf]"
            href={`/blog/${post.slug}`}>
            <div className="relative h-[250px] overflow-hidden bg-[#231f20]">
                {post.cover ? (
                    <Image
                        fill
                        alt={post.title}
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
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
                    className="absolute right-2.5 bottom-5 text-[10px] text-white/80"
                    dateTime={post.date}>
                    {formatDate(post.date, locale)}
                </time>

                <div className="absolute inset-x-0 bottom-0 p-4">
                    {post.categoryNames[0] && (
                        <span className="text-[11px] text-[#ffe900] uppercase">
                            {post.categoryNames[0]}
                        </span>
                    )}
                    <h3 className="mt-1.5 line-clamp-2 text-[12.4px] leading-[16px] font-bold text-white">
                        {post.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center border-b-2 border-[#ffe900] pb-0.5 text-xs text-white transition-transform group-hover:translate-x-0.5">
                        {locale === 'tr' ? 'Hemen İncele' : 'Read now'}
                    </span>
                </div>
            </div>
        </Link>
    )
}
