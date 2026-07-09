// One-shot importer: WordPress REST API -> MDX files + local cover images.
// Run: node scripts/import-blog.mjs
import fs from 'node:fs/promises'
import path from 'node:path'
import TurndownService from 'turndown'

const API = 'https://www.acwistanbul.com/blog/wp-json/wp/v2'
const OUT_DIR = path.join(process.cwd(), 'src/content/blog')
const IMG_DIR = path.join(process.cwd(), 'public/images/blog')
const UA = { headers: { 'User-Agent': 'Mozilla/5.0 acw-migrator' } }

const td = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-' })
td.addRule('stripStyle', { filter: ['style', 'script'], replacement: () => '' })
td.addRule('figure', {
    filter: 'figure',
    replacement: (content) => '\n\n' + content.trim() + '\n\n',
})

function decode(s = '') {
    return s
        .replace(/&#8217;|&#8216;/g, "'")
        .replace(/&#8220;|&#8221;/g, '"')
        .replace(/&#8211;|&#8212;/g, '–')
        .replace(/&#8230;/g, '…')
        .replace(/&hellip;/g, '…')
        .replace(/&amp;/g, '&')
        .replace(/&nbsp;/g, ' ')
        .replace(/&quot;/g, '"')
        .replace(/&#039;|&#39;/g, "'")
        .replace(/<[^>]+>/g, '')
        .trim()
}

function yaml(v) {
    if (Array.isArray(v)) return '[' + v.map((x) => JSON.stringify(x)).join(', ') + ']'
    return JSON.stringify(v ?? '')
}

async function fetchJson(url) {
    const res = await fetch(url, UA)
    if (!res.ok) throw new Error(`${res.status} ${url}`)
    return res.json()
}

async function fetchAll(type) {
    const out = []
    for (let page = 1; ; page++) {
        const res = await fetch(`${API}/${type}?per_page=100&page=${page}`, UA)
        if (res.status === 400 || res.status === 404) break
        if (!res.ok) throw new Error(`${res.status} ${type} p${page}`)
        const batch = await res.json()
        if (!batch.length) break
        out.push(...batch)
        const total = Number(res.headers.get('x-wp-totalpages') || 1)
        if (page >= total) break
    }
    return out
}

async function downloadImage(url, slug) {
    if (!url) return null
    try {
        const ext = (path.extname(new URL(url).pathname) || '.jpg').split('?')[0]
        const file = `${slug}${ext}`
        const dest = path.join(IMG_DIR, file)
        const res = await fetch(url, UA)
        if (!res.ok) return null
        const buf = Buffer.from(await res.arrayBuffer())
        await fs.writeFile(dest, buf)
        return `/images/blog/${file}`
    } catch {
        return null
    }
}

async function main() {
    await fs.mkdir(OUT_DIR, { recursive: true })
    await fs.mkdir(IMG_DIR, { recursive: true })

    console.log('Fetching taxonomies…')
    const [cats, tags] = await Promise.all([fetchAll('categories'), fetchAll('tags')])
    const catMap = Object.fromEntries(cats.map((c) => [c.id, { slug: c.slug, name: decode(c.name) }]))
    const tagMap = Object.fromEntries(tags.map((t) => [t.id, decode(t.name)]))
    await fs.writeFile(
        path.join(process.cwd(), 'src/content/categories.json'),
        JSON.stringify(
            cats
                .filter((c) => c.count > 0)
                .map((c) => ({ slug: c.slug, name: decode(c.name), count: c.count, description: decode(c.description) })),
            null,
            2,
        ),
    )

    console.log('Fetching posts…')
    const posts = await fetchAll('posts')
    console.log(`Got ${posts.length} posts. Writing MDX…`)

    let n = 0
    for (const p of posts) {
        // Sanitize slug to a URL-safe route segment (WP occasionally emits %-encoded chars).
        const slug = decodeURIComponent(p.slug)
            .toLowerCase()
            .replace(/[^a-z0-9-]+/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '')
        const title = decode(p.title?.rendered)
        const excerpt = decode(p.excerpt?.rendered).replace(/\s+/g, ' ').slice(0, 300)
        const cats = (p.categories || []).map((id) => catMap[id]?.slug).filter(Boolean)
        const catNames = (p.categories || []).map((id) => catMap[id]?.name).filter(Boolean)
        const postTags = (p.tags || []).map((id) => tagMap[id]).filter(Boolean).slice(0, 12)

        // featured image
        let cover = null
        if (p._links?.['wp:featuredmedia'] || p.featured_media) {
            try {
                const media = await fetchJson(`${API}/media/${p.featured_media}`)
                cover = await downloadImage(media?.source_url, slug)
            } catch {}
        }

        let body = td.turndown(p.content?.rendered || '')
        body = body.replace(/\n{3,}/g, '\n\n').trim()

        const seo = p.yoast_head_json || {}
        const fm = [
            '---',
            `title: ${yaml(title)}`,
            `slug: ${yaml(slug)}`,
            `date: ${yaml(p.date)}`,
            `modified: ${yaml(p.modified)}`,
            `excerpt: ${yaml(excerpt)}`,
            `description: ${yaml(decode(seo.description || excerpt).slice(0, 300))}`,
            `categories: ${yaml(cats)}`,
            `categoryNames: ${yaml(catNames)}`,
            `tags: ${yaml(postTags)}`,
            `cover: ${yaml(cover)}`,
            `wpId: ${p.id}`,
            '---',
            '',
        ].join('\n')

        await fs.writeFile(path.join(OUT_DIR, `${slug}.mdx`), fm + body + '\n')
        n++
        if (n % 25 === 0) console.log(`  ${n}/${posts.length}`)
    }
    console.log(`DONE. Wrote ${n} posts, ${cats.length} categories.`)
}

main().catch((e) => {
    console.error(e)
    process.exit(1)
})
