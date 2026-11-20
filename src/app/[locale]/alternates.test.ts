import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

import { describe, expect, test } from 'bun:test'

const LOCALE_ROOT = import.meta.dir

// Each localized page names its own path in its metadata; a typo there sends
// the canonical and hreflang links to a URL that 404s.
const ALTERNATES_CALL =
    /(?:localizedAlternates\(\s*\w+\s*,|blogAlternates\()\s*(['`])(.*?)\1/g

const routePattern = (route: string) =>
    route.replace(/\[[^\]]+\]/g, '*').replace(/\$\{[^}]+\}/g, '*')

const files = [
    ...new Bun.Glob('**/{page,layout}.tsx').scanSync({ cwd: LOCALE_ROOT }),
]

const routes = new Set(
    files
        .filter(file => file.endsWith('page.tsx'))
        .map(file => routePattern(`/${dirname(file)}`.replace(/\/\.$/, '/')))
)

const declared = files.flatMap(file =>
    [
        ...readFileSync(join(LOCALE_ROOT, file), 'utf8').matchAll(
            ALTERNATES_CALL
        ),
    ].map(match => ({ file, path: String(match[2]) }))
)

describe('localized alternates', () => {
    test('finds the metadata it checks', () => {
        expect(declared.length).toBeGreaterThan(10)
    })

    test.each(declared.map(d => [d.file, d.path]))(
        '%s points at an existing route (%s)',
        (_file, path) => {
            expect(routes.has(routePattern(path))).toBe(true)
        }
    )
})
