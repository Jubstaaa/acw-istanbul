import { defineConfig, defineCollection, s } from 'velite'

const posts = defineCollection({
    name: 'Post',
    pattern: 'blog/**/*.mdx',
    schema: s
        .object({
            title: s.string(),
            slug: s.string(),
            date: s.string(),
            modified: s.string().optional(),
            excerpt: s.string().optional().default(''),
            description: s.string().optional().default(''),
            categories: s.array(s.string()).default([]),
            categoryNames: s.array(s.string()).default([]),
            tags: s.array(s.string()).default([]),
            cover: s.string().nullable().default(null),
            wpId: s.number().optional(),
            content: s.markdown(),
            metadata: s.metadata(),
        })
        .transform((data) => ({
            ...data,
            readingMinutes: Math.max(1, Math.round(data.metadata.readingTime)),
        })),
})

export default defineConfig({
    root: 'src/content',
    output: {
        data: '.velite',
        assets: 'public/velite',
        base: '/velite/',
        clean: true,
    },
    collections: { posts },
})
