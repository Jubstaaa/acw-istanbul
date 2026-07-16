import { existsSync, readFileSync, readdirSync } from 'fs'
import path from 'path'
import { getPayload } from 'payload'
import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { parse as parseYaml } from 'yaml'
import config from '../src/payload.config'

// Bulk import — skip per-doc revalidation (no Next request scope here anyway).
process.env.DISABLE_REVALIDATE = '1'

interface Frontmatter {
    title: string
    slug: string
    date?: string
    modified?: string
    excerpt?: string
    description?: string
    categories?: string[]
    categoryNames?: string[]
    tags?: string[]
    cover?: string | null
    wpId?: number
}

const BLOG_DIR = path.resolve(process.cwd(), 'src/content/blog')
const PUBLIC_DIR = path.resolve(process.cwd(), 'public')
const CATEGORIES = JSON.parse(
    readFileSync(path.resolve(process.cwd(), 'src/content/categories.json'), 'utf8')
) as { slug: string; name: string; description: string }[]

const LIMIT = process.env.LIMIT ? parseInt(process.env.LIMIT, 10) : Infinity

function parseMdx(raw: string): { data: Frontmatter; body: string } {
    const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
    if (!match) throw new Error('frontmatter not found')
    return { data: parseYaml(match[1]) as Frontmatter, body: match[2].trim() }
}

async function run() {
    const payload = await getPayload({ config })
    const editorConfig = await editorConfigFactory.default({ config: payload.config })

    // 1) Categories — upsert by slug
    const catId = new Map<string, number | string>()
    for (const c of CATEGORIES) {
        const existing = await payload.find({
            collection: 'categories',
            where: { slug: { equals: c.slug } },
            limit: 1,
        })
        if (existing.docs[0]) {
            catId.set(c.slug, existing.docs[0].id)
        } else {
            const created = await payload.create({
                collection: 'categories',
                data: { name: c.name, slug: c.slug, description: c.description || undefined },
            })
            catId.set(c.slug, created.id)
        }
    }
    payload.logger.info(`Kategoriler hazır: ${catId.size}`)

    // 2) Posts
    const files = readdirSync(BLOG_DIR)
        .filter((f) => f.endsWith('.mdx'))
        .slice(0, LIMIT)

    let created = 0
    let skipped = 0
    for (const file of files) {
        const { data, body } = parseMdx(readFileSync(path.join(BLOG_DIR, file), 'utf8'))

        const existing = await payload.find({
            collection: 'posts',
            where: { slug: { equals: data.slug } },
            limit: 1,
        })
        if (existing.docs[0]) {
            skipped++
            continue
        }

        // Cover upload
        let coverId: number | string | undefined
        if (data.cover) {
            const coverPath = path.join(PUBLIC_DIR, data.cover)
            if (existsSync(coverPath)) {
                const media = await payload.create({
                    collection: 'media',
                    filePath: coverPath,
                    data: { alt: data.title },
                })
                coverId = media.id
            }
        }

        const content = convertMarkdownToLexical({ editorConfig, markdown: body })
        const categoryIds = (data.categories || [])
            .map((s) => catId.get(s))
            .filter((v): v is number | string => v != null)

        await payload.create({
            collection: 'posts',
            data: {
                title: data.title,
                slug: data.slug,
                publishedAt: data.date,
                excerpt: data.excerpt,
                description: data.description,
                cover: coverId,
                categories: categoryIds,
                tags: data.tags || [],
                content,
                _status: 'published',
                // Preserve original WordPress dates so sitemap lastmod is real.
                createdAt: data.date,
                updatedAt: data.modified || data.date,
            },
        })
        created++
        if (created % 25 === 0) payload.logger.info(`... ${created} yazı aktarıldı`)
    }

    payload.logger.info(`Bitti. Oluşturulan: ${created}, atlanan (zaten var): ${skipped}`)
    process.exit(0)
}

run().catch((err) => {
    console.error(err)
    process.exit(1)
})
