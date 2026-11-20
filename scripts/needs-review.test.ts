import { describe, expect, test } from 'bun:test'

const script = `${import.meta.dir}/needs-review.sh`

function needsReview(names: string) {
    return Bun.spawnSync(['sh', script, names]).exitCode === 0
}

describe('needs-review.sh', () => {
    test.each([
        'next',
        'react',
        'react-dom',
        'payload',
        '@payloadcms/ui',
        '@next/third-parties',
        'eslint-config-next',
        '@types/react',
        'tailwindcss',
        '@tailwindcss/postcss',
        // A group lists its packages comma-joined.
        'payload, @payloadcms/db-sqlite, @payloadcms/next',
        'zod, next',
        'zod,react-dom',
    ])('holds %p for a human', names => {
        expect(needsReview(names)).toBe(true)
    })

    test.each([
        'zod',
        'react-hook-form',
        '@ai-sdk/react',
        'next-intl',
        'payload-extra',
        'zod, clsx',
    ])('lets %p merge on its own', names => {
        expect(needsReview(names)).toBe(false)
    })
})
