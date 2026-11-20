// Smoke test for a running container, run by CI's image job against the
// candidate image on a freshly migrated, empty database:
//   SMOKE_BASE_URL=http://127.0.0.1:3000 bun scripts/smoke.ts
// It creates the first admin and seeds site settings, a category and a tagged
// post, then:
// - expects pages to show the seeded settings, then to show a changed value
//   after an edit (the CMS hooks revalidate the cached pages);
// - requests every URL in the sitemap, both languages, and expects a 200, so
//   a page that fails to render cannot ship.
// CI separately checks that no CMS page was rendered at build time.

import process from 'node:process'

const base = process.env.SMOKE_BASE_URL ?? 'http://127.0.0.1:3000'
const run = Date.now()
const postSlug = `smoke-${run}`
const categorySlug = `smoke-kategori-${run}`
const tag = `smoketag${run}`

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

async function api(path: string, token: string, body: unknown) {
    const response = await request(path, {
        body: JSON.stringify(body),
        headers: { authorization: `JWT ${token}` },
        method: 'POST',
    })
    if (!response.ok) {
        throw new Error(
            `${path} answered ${response.status}: ${await response.text()}`
        )
    }
    return json(response)
}

async function firstAdmin(): Promise<string> {
    const response = await request('/api/users/first-register', {
        body: JSON.stringify({
            email: 'smoke@example.com',
            password: crypto.randomUUID(),
        }),
        method: 'POST',
    })
    if (!response.ok) {
        throw new Error(`first-register answered ${response.status}`)
    }
    const { token } = await json(response)
    if (typeof token !== 'string') throw new Error('first-register gave no token')
    return token
}

function setAddress(token: string, address: string) {
    return api('/api/globals/site-settings', token, {
        contact: {
            address,
            email: 'smoke@example.com',
            phones: [{ number: '+90 000 000 00 00' }],
        },
    })
}

async function seedBlog(token: string) {
    const category = await api('/api/categories', token, {
        name: 'Smoke kategori',
        slug: categorySlug,
    })
    const doc = category.doc as { id?: unknown } | undefined
    if (doc?.id === undefined) throw new Error('category create gave no id')
    await api('/api/posts', token, {
        _status: 'published',
        categories: [doc.id],
        publishedAt: new Date().toISOString(),
        slug: postSlug,
        tags: [tag],
        title: 'Smoke yazısı',
    })
}

async function expectPage(path: string, status = 200, text?: string) {
    const started = performance.now()
    const response = await request(path)
    const body = await response.text()
    const ms = Math.round(performance.now() - started)
    if (response.status !== status) {
        fail(`${path}: expected ${status}, got ${response.status}`)
    } else if (text && !body.includes(text)) {
        fail(`${path}: body does not contain ${JSON.stringify(text)}`)
    } else {
        console.log(`ok   ${path} ${response.status} ${ms}ms`)
    }
    return body
}

// Every page URL the sitemap names, with its hreflang alternates, as paths.
function sitemapPaths(xml: string) {
    const urls = [
        ...xml.matchAll(/<loc>([^<]+)<\/loc>/g),
        ...xml.matchAll(/hreflang="[^"]+"\s+href="([^"]+)"/g),
    ].map(match => match[1] ?? '')
    return [...new Set(urls.map(url => new URL(url).pathname))].sort()
}

const token = await firstAdmin()
const before = `Smoke Sokak ${run}`
const after = `Smoke Cadde ${run}`
await setAddress(token, before)
await seedBlog(token)

await expectPage('/api/health', 200, '"status":"ok"')
for (const path of ['/', '/en', '/iletisim']) {
    await expectPage(path, 200, before)
}
await setAddress(token, after)
for (const path of ['/', '/en', '/iletisim']) {
    await expectPage(path, 200, after)
}

await expectPage('/blog', 200, postSlug)
await expectPage(`/blog/${postSlug}`, 200, 'Smoke yazısı')
await expectPage(`/blog/kategori/${categorySlug}`, 200, postSlug)
await expectPage(`/blog/etiket/${tag}`, 200, postSlug)
await expectPage('/blog/rss.xml', 200, postSlug)
await expectPage('/robots.txt')
await expectPage('/admin/login')
await expectPage('/bu-sayfa-yok', 404)

const sitemap = await expectPage('/sitemap.xml', 200, postSlug)
const paths = sitemapPaths(sitemap)
if (paths.length < 20) fail(`sitemap lists only ${paths.length} pages`)
for (const path of paths) await expectPage(path)

if (failures.length > 0) {
    console.error(`${failures.length} smoke check(s) failed`)
    process.exit(1)
}
console.log(`smoke test passed (${paths.length} sitemap pages)`)
