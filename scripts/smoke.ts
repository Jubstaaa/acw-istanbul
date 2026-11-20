// Smoke test for a running container, run by CI's image job against the
// candidate image on a freshly migrated, empty database:
//   SMOKE_BASE_URL=http://127.0.0.1:3000 bun scripts/smoke.ts
// It creates the first admin, writes a marker into the site settings, publishes
// a post, and then expects the public pages, the sitemap and the feed to show
// them. Pages rendered at build time would show
// the build's empty database instead, so this also proves the CMS pages render
// at request time. Run it with DISABLE_REVALIDATE set in the container, or the
// settings hook would refresh a stale page and hide exactly that regression.

import process from 'node:process'

const base = process.env.SMOKE_BASE_URL ?? 'http://127.0.0.1:3000'
const marker = `Smoke Sokak ${Date.now()}`
const postSlug = `smoke-${Date.now()}`

interface Check {
    expect?: string
    path: string
    status?: number
}

const pages: Check[] = [
    { expect: '"status":"ok"', path: '/api/health' },
    { expect: marker, path: '/' },
    { expect: marker, path: '/en' },
    { expect: marker, path: '/hakkimizda' },
    { expect: marker, path: '/iletisim' },
    { path: '/neler-yapiyoruz' },
    { expect: postSlug, path: '/blog' },
    { expect: 'Smoke yazısı', path: `/blog/${postSlug}` },
    { expect: postSlug, path: '/sitemap.xml' },
    { expect: postSlug, path: '/blog/rss.xml' },
    { path: '/robots.txt' },
    { path: '/admin/login' },
    { path: '/bu-sayfa-yok', status: 404 },
]

const failures: string[] = []

function fail(message: string) {
    failures.push(message)
    console.error(`FAIL ${message}`)
}

async function request(path: string, init: RequestInit = {}) {
    return fetch(new URL(path, base), {
        ...init,
        headers: { 'content-type': 'application/json', ...init.headers },
        signal: AbortSignal.timeout(30_000),
    })
}

async function json(response: Response): Promise<Record<string, unknown>> {
    const body: unknown = await response.json()
    if (typeof body !== 'object' || body === null) {
        throw new Error(`expected a JSON object, got ${String(body)}`)
    }
    return body as Record<string, unknown>
}

async function seedContent() {
    const credentials = {
        email: 'smoke@example.com',
        password: crypto.randomUUID(),
    }
    const register = await request('/api/users/first-register', {
        body: JSON.stringify(credentials),
        method: 'POST',
    })
    if (!register.ok) {
        throw new Error(`first-register answered ${register.status}`)
    }
    const { token } = await json(register)
    if (typeof token !== 'string') throw new Error('first-register gave no token')

    const update = await request('/api/globals/site-settings', {
        body: JSON.stringify({
            contact: {
                address: marker,
                email: 'smoke@example.com',
                phones: [{ number: '+90 000 000 00 00' }],
            },
        }),
        headers: { authorization: `JWT ${token}` },
        method: 'POST',
    })
    if (!update.ok) {
        throw new Error(
            `site-settings update answered ${update.status}: ${await update.text()}`
        )
    }

    const post = await request('/api/posts', {
        body: JSON.stringify({
            _status: 'published',
            publishedAt: new Date().toISOString(),
            slug: postSlug,
            title: 'Smoke yazısı',
        }),
        headers: { authorization: `JWT ${token}` },
        method: 'POST',
    })
    if (!post.ok) {
        throw new Error(
            `post create answered ${post.status}: ${await post.text()}`
        )
    }
}

async function checkPage({ expect, path, status = 200 }: Check) {
    const started = performance.now()
    const response = await request(path)
    const body = await response.text()
    const ms = Math.round(performance.now() - started)
    if (response.status !== status) {
        fail(`${path}: expected ${status}, got ${response.status}`)
        return
    }
    if (expect && !body.includes(expect)) {
        fail(`${path}: body does not contain ${JSON.stringify(expect)}`)
        return
    }
    console.log(`ok   ${path} ${response.status} ${ms}ms`)
}

await seedContent()
for (const page of pages) await checkPage(page)

if (failures.length > 0) {
    console.error(`${failures.length} smoke check(s) failed`)
    process.exit(1)
}
console.log('smoke test passed')
