# ACW İstanbul — acwistanbul.com

The legacy PHP (CodeIgniter) marketing site **and** the separate WordPress blog, rebuilt and merged into a **single modern Next.js application**. The corporate site and blog now share one design system and one codebase, with all original content preserved 1:1.

## Getting started

```bash
bun install
cp .env.example .env.local   # add keys; most are optional for local dev
bun dev                      # http://localhost:3000
bun run test                 # bun test --isolate --coverage (fails under the floor in bunfig.toml)
bun run lint && bun run typecheck
```

Pages that read the CMS render on their first request, so a build needs no content: `NODE_ENV=production bun run migrate` (under Node 26) on an empty `DATABASE_URI`, then `bun run build`. Migrate first: the build's workers otherwise race to apply the same migration.

### Tech stack

- **Next.js 16** (App Router, Turbopack) + **TypeScript**
- **Payload CMS 3** on **SQLite** — blog posts, services, team, references, FAQ, landing pages and site settings, edited at `/admin`; uploads go to a DigitalOcean Spaces bucket (`@payloadcms/storage-s3`)
- **Tailwind CSS v4** (design tokens in `src/app/globals.css`)
- **next-intl** — TR (default, no prefix) + EN (`/en`); the blog is Turkish-only
- **Framer Motion** — reveals, hero, mobile menu, chat panel · **Embla** — blog and works carousels · **Font Awesome** — the one icon set (CMS icon picker stores its names)
- **AI SDK** + DigitalOcean inference — on-site chatbot with blog retrieval (chat model from `DO_INFERENCE_CHAT_MODEL`, default `router:general`, DigitalOcean's automatic model router, `bge-m3` embeddings, `src/lib/chat/`)
- **react-hook-form + zod** — contact and careers forms; mail goes through the Cloudflare email relay worker in `deploy/email-relay` (SMTP only as a fallback)
- **Cloudflare Turnstile** on the forms and the chatbot
- **Bun** package manager and test runner · **ESLint + Prettier** (4-space, single quote, no semicolon)

### Environment

`.env.example` lists every variable the app reads, with a comment; the few the runtime or the deploy sets are named at its end. Without the inference keys the chatbot answers 503; without mail settings the forms cannot deliver. In production `TURNSTILE_SECRET` and `PAYLOAD_SECRET` are required: a missing or test Turnstile secret makes every form and chat request fail closed.

## Development

### Project structure

```
src/
├── app/[locale]/              # every page; a route's private parts live in its _components/
│   ├── _components/home/      # home page sections
│   ├── [service]/             # data-driven service and landing pages
│   ├── blog/                  # list, post, category, tag (+ _components/)
│   └── hakkimizda, ekip, referanslar, neler-yapiyoruz, iletisim, …
├── app/blog/rss.xml           # outside [locale] on purpose: the blog and its feed are Turkish-only
├── app/api/                   # chat, contact, careers, turnstile, meta/event
├── app/(payload)/             # Payload admin and REST API (generated)
├── collections/, globals/     # Payload schema
├── components/                # parts shared by more than one route (single-file parts are components/<name>.tsx)
├── content/                   # site-config (nav, hero copy, quotes), landings.json, site-content.json
├── lib/
│   ├── blog/                  # Payload read path for posts
│   ├── chat/                  # chatbot model, prompt, retrieval, guards
│   ├── cms/                   # cached Payload reads and revalidation hooks
│   ├── forms/                 # contact and careers zod schemas
│   ├── security/              # client IP, rate limiting, origin check, Turnstile, body limits
│   └── seo/                   # metadata helpers and JSON-LD builders
├── i18n/                      # next-intl routing / navigation / request
└── messages/{tr,en}.json      # UI strings
```

Tests sit next to the code they cover (`*.test.ts`). Each test file runs in its own module registry (`--isolate`), so a `mock.module` in one file never leaks into another. `bun run test` enforces the per-file coverage floor in `bunfig.toml`; Bun counts only files some test imports, so the aggregate it prints is not a share of the codebase.

### Database migrations

Production runs with `NODE_ENV=production`, where Payload never pushes schema, so `src/migrations` is the only way a schema change reaches the live SQLite database. Pending migrations run at server start (`prodMigrations` in `src/payload.config.ts`, triggered by `src/instrumentation.ts`), before the container turns healthy; CI's image job runs every migration on an empty database first. The deploy snapshots the database before the new release starts, so a migration that fails, or a release that never turns healthy, is rolled back together with the database.

Local development keeps using push mode; never run `bun run migrate` against a database that development pushed to.

#### Upgrading Payload or changing a collection

1. Bump every `payload` / `@payloadcms/*` package to the same version (or edit the collection), then run `bun run migrate:create <name>` under Node 26 (`fnm exec --using=26 bun run migrate:create <name>`).
2. Review the generated SQL in `src/migrations/` and commit it with the change. CI's `bun run migrate:check` fails when the Payload config and the committed migrations disagree, which is what catches an upgrade that quietly adds a column.
3. Keep migrations additive (expand, then contract in a later release) so the previous image still runs on the new schema; the deploy's snapshot covers the automatic rollback, and `restore_snapshot` a manual one.
4. After the deploy, `bun run migrate:status` (or `select * from payload_migrations` on the droplet) shows it applied.

The first migration is a baseline of the 3.94 schema. On a database that already has it (production) it only records itself in `payload_migrations`. On an empty one it builds the schema.

### Dependency audit

CI runs `bun run audit` (`bun audit --audit-level=high`) and fails on any high or critical advisory.

`package.json` overrides `happy-dom` to `^21.0.4`: Payload 3.x pins `@lexical/headless` 0.50, which asks for `happy-dom` 20 (GHSA-834v-8h66-3h79, GHSA-c8p4-j97h-3vg8). Lexical 0.53 already uses `happy-dom` 21, and the site never runs Lexical's server-side HTML conversion, so the newer version is a drop-in. Drop the override once Payload ships `@lexical/headless` ≥ 0.53.

It also overrides `dompurify` to `^3.5.1`: the admin's code editor (`monaco-editor` 0.58, through `@payloadcms/ui`) pins DOMPurify 3.4.17 exactly, which has GHSA-hrxw (`SAFE_FOR_TEMPLATES` bypass). 3.5 is a minor release with the same API. Drop it once `monaco-editor` depends on DOMPurify ≥ 3.5.

## API protection

`withPayload` adds `Accept-CH`, `Vary` and `Critical-CH: Sec-CH-Prefers-Color-Scheme` to every path so the admin can pick its theme. `Critical-CH` makes Chrome restart a first navigation that lacks the hint (an internal 307, about a second on a phone), so `next.config.ts` narrows that rule to `/admin/:path*`; the public pages do not use the hint.

All public endpoints are same-origin only, rate-limited per client IP in process (`rate-limiter-flexible`), size-capped while the body streams in, and schema-validated with zod. The client IP is the `X-Real-IP` header the shared Caddy sets from the socket address; nothing client-supplied is trusted for it.

## Error reporting

Errors go to the self-hosted GlitchTip at `errors.webgooh.tech` (project
`acw-istanbul`) through `@sentry/nextjs`, with the shared privacy options of
[`@jubstaa/glitchtip`](https://www.npmjs.com/package/@jubstaa/glitchtip). Both
DSNs are optional: unset, nothing is sent.

- **Server:** `src/instrumentation.ts` initialises from `GLITCHTIP_DSN`
  (Infisical, rendered into `/opt/acw/.env`). `onRequestError` still logs its
  JSON line and also reports the error, with the password-reset token masked in
  the path. Payload API errors with status 500 or above are reported by the
  `afterError` hook in `src/payload.config.ts`.
- **Browser:** `src/instrumentation-client.ts` initialises from
  `NEXT_PUBLIC_GLITCHTIP_DSN`, the repository variable `ci.yml` passes to the
  image build. The error boundaries report render errors the server did not
  already report.
- **What is sent:** errors only, without request details, user, IP, local
  variables or breadcrumbs. `release` is the commit SHA.

## Deployment

A Docker image behind the shared Caddy (`/opt/proxy`) on the DigitalOcean droplet; the SQLite file lives on the host (`/opt/acw/data/payload-data`).

- **CI** (`.github/workflows/ci.yml`, on every pull request and again on `main` before a deploy). The required `check` passes only when every job below succeeded (`re-actors/alls-green`):
    - `gate` and `project`: format, lint (`--max-warnings 0`; every TypeScript file, scripts and root config included, `.only`/`.skip` banned in tests), typecheck, tests with the coverage floor, knip, dependency-cruiser, jscpd, `migrate:check`, `generated:check`, dependency audit, Trivy (dependencies, secrets, Dockerfile), gitleaks, actionlint.
    - `email-relay`: typecheck, tests and audit of the Worker in `deploy/email-relay`.
    - `image` (after `gate` and `project`): builds the production image (no live data, no live secret: it migrates an empty database and uses a throwaway secret), runs it with the production compose file (it lives in [webgooh-stacks](https://github.com/Jubstaaa/webgooh-stacks/tree/main/apps/acw), which installs it on the droplet), runs `bun run smoke` against it and scans it with Trivy. On `main` it pushes exactly that image as `ghcr.io/jubstaaa/acw-istanbul:<sha>`.
- **Deploy** (`.github/workflows/deploy.yml`, on push to `main`, `production` environment): the push runs the whole CI on the merged tree, which no pull request ran; then `Jubstaaa/deploy-actions/compose` asks the droplet to release the tag (the deploy key can only run `deploy-app acw` there), which snapshots `acw.db`, runs `docker compose up --wait`, gates on `/api/health`, rolls back image and database together if the release never turns healthy, and finally requests every sitemap URL once so visitors get cached pages.
- **Lighthouse** (`.github/workflows/lighthouse.yml`, every Monday 06:00 UTC and on manual dispatch): Lighthouse CI audits the live site (home, contact, web design service, blog, English home) with `lighthouserc.production.json` (`bun run lighthouse:production`). The pages come from the Payload database, which a pull request's image starts empty, so the deployed site is audited instead. Below 0.9 for performance, 0.95 for accessibility and best practices, or 1 for SEO fails the run. The brand yellow (`#FFDE00`) used as text on white fails colour contrast on the service pages; it stays by design, so that audit is red until the colour changes.
- **Rollback**: see `deploy/RUNBOOK.md`. In short: run the Deploy workflow with `image_tag=<full commit sha>`, and add `restore_snapshot=true` when that release predates a migration.

See `deploy/README.md` for the droplet bootstrap.

### Why the pipeline looks the way it does

The workflows carry no comments, by the same rule as the code; what was
load-bearing is here.

- **Thresholds are ratchets, not opinions.** `--max-warnings 0`: the last
  `no-img-element` warnings went when the service page template moved to
  `next/image`; jscpd's 3 % is the shared ceiling (today:
  2.21 %, 29 clones, down from 14.61 % and 113 before the five service views
  shared one template). Both only ever go down.
- **`NEXT_PUBLIC_SITE_URL` is a literal in the workflow**, not a repository
  variable, so a run triggered by a bot with restricted access still builds the
  same image.
- **Payload's CLI runs on Node, not Bun** — its `tsx` loader hooks do not work
  under Bun — and on 26, which is what the Dockerfile's runner image uses.
- **`migrate:check`** fails when a collection or a Payload upgrade changes the
  schema without a committed migration; production never pushes schema, so that
  change would otherwise reach the live database only as errors.
  **`generated:check`** fails when `src/payload-types.ts` or the admin import
  map is stale.
- **gitleaks** scans each commit of a pull request, so a secret added and
  removed again within the branch is still caught; anything else scans the whole
  history. It runs with `safe.directory`, because the container's root does not
  own the checkout and git would otherwise refuse and scan nothing.
- **No CMS page may be rendered at build.** A page baked at build time would
  serve the build's empty database until someone edited that content, so the
  image job fails when it finds one.
- **The image is pushed by SHA only**, and `:latest` moves on the host after the
  release is healthy — never from CI.
- **Concurrency**: a newer push supersedes a running pull-request check, but a
  deploy is never cancelled mid-way.
- **Renovate automerge** is Renovate's own, through GitHub's auto-merge: the
  pull request merges when the branch ruleset's required checks pass, and
  nothing in this repository has to hold a token to do it. Patch and minor
  updates merge on their own. Majors, GitHub Actions and the Docker base image
  wait for a human, because those run inside the deploy next to its secrets, and
  the shared preset holds Payload, Next, React and Tailwind back as well — a
  Payload bump can need a schema migration, and the framework packages change
  prerendering, the RSC runtime and the generated CSS.

## License

The source code is MIT licensed. The ACW İstanbul name, logo, photographs and site content are not part of the license and stay with their owners.
