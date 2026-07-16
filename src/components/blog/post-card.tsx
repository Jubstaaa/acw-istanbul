import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import type { PostMeta } from '@/lib/blog'
import { formatDate } from '@/lib/utils'

export function PostCard({ post, locale }: { post: PostMeta; locale: Locale }) {
    return (
        <Link href={`/blog/${post.slug}`} className="group flex flex-col">
            <div className="bg-ink-900 relative aspect-[4/3] overflow-hidden rounded-2xl">
                {post.cover ? (
                    <Image
                        src={post.cover}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="font-display text-brand grid h-full place-items-center text-2xl font-bold">
                        ACW
                    </div>
                )}
                <div className="via-ink-950/40 absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5">
                    {post.categoryNames[0] && (
                        <span className="text-brand text-[11px] font-bold tracking-wider uppercase">
                            {post.categoryNames[0]}
                        </span>
                    )}
                    <h3 className="mt-1.5 line-clamp-2 text-base leading-snug font-bold text-white">
                        {post.title}
                    </h3>
                    <span className="border-brand mt-3 inline-flex items-center gap-1 border-b-2 pb-0.5 text-xs font-semibold text-white transition-transform group-hover:translate-x-0.5">
                        {locale === 'tr' ? 'Hemen İncele' : 'Read now'}
                    </span>
                </div>
            </div>

            <div className="text-ink-400 mt-4 flex items-center gap-3 text-xs font-medium">
                <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
                <span className="bg-ink-400 size-1 rounded-full" />
                <span>
                    {post.readingMinutes} {locale === 'tr' ? 'dk' : 'min'}
                </span>
            </div>
        </Link>
    )
}
