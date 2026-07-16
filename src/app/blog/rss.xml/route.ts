import { getAllPosts } from '@/lib/blog'
import { siteConfig } from '@/lib/site-config'

function escape(s: string) {
    return s
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
}

export async function GET() {
    const posts = await getAllPosts()
    const items = posts
        .map((p) => {
            const url = `${siteConfig.domain}/blog/${p.slug}`
            return `    <item>
      <title>${escape(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <description>${escape(p.description || p.excerpt || '')}</description>
    </item>`
        })
        .join('\n')

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(siteConfig.legalName)} — Blog</title>
    <link>${siteConfig.domain}/blog</link>
    <description>ACW İstanbul reklam ajansı blog yazıları.</description>
    <language>tr</language>
    <atom:link href="${siteConfig.domain}/blog/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`

    return new Response(xml, {
        headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    })
}
