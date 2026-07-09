import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import type { PostMeta } from '@/lib/blog'
import { formatDate } from '@/lib/utils'

export function PostCard({ post, locale }: { post: PostMeta; locale: Locale }) {
    return (
        <Link href={`/blog/${post.slug}`} className="group flex flex-col">
            <div className="bg-ink-100 relative aspect-[16/10] overflow-hidden rounded-2xl">
                {post.cover ? (
                    <Image
                        src={post.cover}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="bg-ink-900 font-display text-brand grid h-full place-items-center text-2xl font-bold">
                        ACW
                    </div>
                )}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {post.categoryNames.slice(0, 1).map((c) => (
                        <span
                            key={c}
                            className="bg-paper/90 text-ink-900 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur"
                        >
                            {c}
                        </span>
                    ))}
                </div>
            </div>

            <div className="text-ink-400 mt-5 flex items-center gap-3 text-xs font-medium">
                <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
                <span className="bg-ink-400 size-1 rounded-full" />
                <span>
                    {post.readingMinutes} {locale === 'tr' ? 'dk' : 'min'}
                </span>
            </div>

            <h3 className="text-ink-900 group-hover:text-ink-600 mt-3 text-lg leading-snug font-bold transition-colors">
                {post.title}
            </h3>
            <p className="text-ink-600 mt-2 line-clamp-2 text-sm leading-relaxed">{post.excerpt}</p>

            <span className="text-ink-900 mt-4 inline-flex items-center gap-1 text-sm font-semibold">
                {locale === 'tr' ? 'Oku' : 'Read'}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
        </Link>
    )
}
