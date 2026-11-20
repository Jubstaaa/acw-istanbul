import { describe, expect, test } from 'bun:test'

const script = `${import.meta.dir}/needs-review.sh`

// Mirrors the workflow: only exit code 10 lets an update merge on its own.
const SAFE = 10

function exitCode(args: string[], path = script) {
    return Bun.spawnSync(['sh', path, ...args]).exitCode
}

function needsReview(names: string) {
    return exitCode([names]) !== SAFE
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
    test('holds an update with no package names', () => {
        expect(needsReview('')).toBe(true)
    })

    test('fails closed when called without arguments', () => {
        expect(exitCode([])).not.toBe(SAFE)
    })

    test('fails closed when the script is missing', () => {
        expect(exitCode(['zod'], `${import.meta.dir}/missing.sh`)).not.toBe(
            SAFE
        )
    })
})
