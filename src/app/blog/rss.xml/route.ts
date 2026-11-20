import { Feed } from 'feed'

import { getAllPosts } from '@/lib/blog/blog'
import { siteConfig } from '@/lib/site-config'

// Read on each request: the build has an empty database; getAllPosts is a
// cached read, invalidated by the posts hook.
export const dynamic = 'force-dynamic'

export async function GET() {
    const posts = await getAllPosts()
    const now = new Date()

    const feed = new Feed({
        copyright: `© ${now.getFullYear()} ${siteConfig.legalName}`,
        description: 'ACW İstanbul reklam ajansı blog yazıları.',
        feedLinks: { rss: `${siteConfig.domain}/blog/rss.xml` },
        id: `${siteConfig.domain}/blog`,
        language: 'tr',
        link: `${siteConfig.domain}/blog`,
        title: `${siteConfig.legalName} — Blog`,
        updated: posts[0]?.date ? new Date(posts[0].date) : now,
    })

    for (const p of posts) {
        const url = `${siteConfig.domain}/blog/${p.slug}`
        feed.addItem({
            date: new Date(p.date),
            description: p.description || p.excerpt || '',
            id: url,
            link: url,
            title: p.title,
        })
    }

    return new Response(feed.rss2(), {
        headers: {
            'Cache-Control': 'public, max-age=3600',
            'Content-Type': 'application/xml; charset=utf-8',
        },
    })
}
