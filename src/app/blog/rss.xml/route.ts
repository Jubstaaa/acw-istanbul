import { Feed } from 'feed'
import { getAllPosts } from '@/lib/blog'
import { siteConfig } from '@/lib/site-config'

// Static + on-demand: regenerated only when the Posts hook revalidates this path.
export const dynamic = 'force-static'

export async function GET() {
    const posts = await getAllPosts()
    const now = new Date()

    const feed = new Feed({
        title: `${siteConfig.legalName} — Blog`,
        description: 'ACW İstanbul reklam ajansı blog yazıları.',
        id: `${siteConfig.domain}/blog`,
        link: `${siteConfig.domain}/blog`,
        language: 'tr',
        copyright: `© ${now.getFullYear()} ${siteConfig.legalName}`,
        updated: posts[0]?.date ? new Date(posts[0].date) : now,
        feedLinks: { rss: `${siteConfig.domain}/blog/rss.xml` },
    })

    for (const p of posts) {
        const url = `${siteConfig.domain}/blog/${p.slug}`
        feed.addItem({
            title: p.title,
            id: url,
            link: url,
            description: p.description || p.excerpt || '',
            date: new Date(p.date),
        })
    }

    return new Response(feed.rss2(), {
        headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    })
}
