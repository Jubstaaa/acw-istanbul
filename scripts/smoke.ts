// Smoke test for a running container, run by CI's image job against the
// candidate image on a freshly migrated, empty database:
//   SMOKE_BASE_URL=http://127.0.0.1:3000 bun scripts/smoke.ts
// It creates the first admin and seeds site settings, a category and a tagged
// post, then:
// - expects pages to show the seeded settings, then to show a changed value
//   after an edit (the CMS hooks revalidate the cached pages);
// - for every other collection a page renders, renders that page first, then
//   creates or edits a document and expects the page to show it, so a reader
//   whose cache tag no hook revalidates cannot ship;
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

async function patch(path: string, token: string, body: unknown) {
    const response = await request(path, {
        body: JSON.stringify(body),
        headers: { authorization: `JWT ${token}` },
        method: 'PATCH',
    })
    if (!response.ok) {
        throw new Error(
            `${path} answered ${response.status}: ${await response.text()}`
        )
    }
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

// Each edit lands on pages rendered and cached just before it, and is checked
// before the next edit, so a page only shows the new value if that edit's own
// hook revalidates the tag the page's read carries.
const landingSlug = `smoke-landing-${run}`
const edits: {
    apply: () => Promise<unknown>
    expect: [path: string, text: string][]
    name: string
}[] = [
    {
        apply: () => api('/api/references', token, { name: `Marka ${run}` }),
        expect: [
            ['/neler-yapiyoruz', `Marka ${run}`],
            ['/referanslar', `Marka ${run}`],
        ],
        name: 'references',
    },
    {
        apply: () => api('/api/team', token, { name: `Ekip ${run}` }),
        expect: [['/ekip', `Ekip ${run}`]],
        name: 'team',
    },
    {
        apply: () =>
            api('/api/faq', token, {
                answer: 'Smoke cevabı.',
                question: `Soru ${run}?`,
            }),
        expect: [['/sikca-sorulan-sorular', `Soru ${run}?`]],
        name: 'faq',
    },
    {
        apply: () =>
            api('/api/services', token, {
                slug: 'yapay-zeka',
                title: `Hizmet ${run}`,
            }),
        expect: [['/yapay-zeka', `Hizmet ${run}`]],
        name: 'services',
    },
    {
        apply: () =>
            api('/api/landings', token, {
                heroTitle: `Landing ${run}`,
                slug: landingSlug,
            }),
        expect: [
            ['/sitemap.xml', landingSlug],
            [`/${landingSlug}`, `Landing ${run}`],
        ],
        name: 'landings',
    },
    {
        // Only the post's own tag is expired at once; its page must still
        // show the edit on the next view.
        apply: () =>
            patch(`/api/posts?where[slug][equals]=${postSlug}`, token, {
                _status: 'published',
                title: `Yazı ${run}`,
            }),
        expect: [[`/blog/${postSlug}`, `Yazı ${run}`]],
        name: 'posts',
    },
    {
        apply: () =>
            patch(`/api/categories?where[slug][equals]=${categorySlug}`, token, {
                name: `Kategori ${run}`,
            }),
        expect: [[`/blog/kategori/${categorySlug}`, `Kategori ${run}`]],
        name: 'categories',
    },
]
for (const edit of edits) {
    for (const [path] of edit.expect) {
        if (path !== `/${landingSlug}`) await expectPage(path)
    }
    await edit.apply()
    for (const [path, text] of edit.expect) await expectPage(path, 200, text)
}

await expectPage('/blog', 200, postSlug)
await expectPage(`/blog/${postSlug}`, 200, `Yazı ${run}`)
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
