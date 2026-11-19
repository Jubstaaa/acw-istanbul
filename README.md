# ACW İstanbul — acwistanbul.com

The legacy PHP (CodeIgniter) marketing site **and** the separate WordPress blog, rebuilt and merged into a **single modern Next.js application**. The corporate site and blog now share one design system and one codebase, with all original content preserved 1:1.

## Tech Stack

- **Next.js 16** (App Router, Turbopack) + **TypeScript**
- **Payload CMS 3** on **SQLite** — blog posts, services, team, references, FAQ, landing pages and site settings, edited at `/admin`; uploads go to a DigitalOcean Spaces bucket (`@payloadcms/storage-s3`)
- **Tailwind CSS v4** (design tokens in `src/app/globals.css`)
- **next-intl** — TR (default, no prefix) + EN (`/en`); the blog is Turkish-only
- **Framer Motion** — hero slider, reveals, mobile menu, chat widget
- **AI SDK** + DigitalOcean inference — on-site chatbot with blog retrieval (`gemma-4-31B-it` chat, `bge-m3` embeddings, `src/lib/chat/`)
- **react-hook-form + zod** — contact and careers forms; mail goes through the Cloudflare email relay worker in `deploy/email-relay` (SMTP only as a fallback)
- **Cloudflare Turnstile** on the forms and the chatbot
- **Bun** package manager and test runner · **ESLint + Prettier** (4-space, single quote, no semicolon)

## Getting Started

```bash
bun install
cp .env.example .env.local   # add keys; most are optional for local dev
bun dev                      # http://localhost:3000
bun run test                 # bun test
bun run lint && bun run type-check
```

Pages prerender against the Payload database, so a local build needs a populated `payload-data/acw.db`.

## Environment Variables

`.env.example` lists every variable with a comment. Without the inference keys the chatbot answers 503; without mail settings the forms cannot deliver. In production `TURNSTILE_SECRET` and `PAYLOAD_SECRET` are required: a missing or test Turnstile secret makes every form and chat request fail closed.

## Project Structure

```
src/
├── app/[locale]/              # every page; a route's private parts live in its _components/
│   ├── _components/home/      # home page sections
│   ├── [service]/             # data-driven service and landing pages
│   ├── blog/                  # list, post, category, tag (+ _components/)
│   └── hakkimizda, ekip, referanslar, neler-yapiyoruz, iletisim, …
├── app/api/                   # chat, contact, careers, turnstile, meta/event
├── app/(payload)/             # Payload admin and REST API (generated)
├── collections/, globals/     # Payload schema
├── components/                # parts shared by more than one route (header, footer, forms, ui/)
├── lib/                       # cms, seo, site-config, …
│   ├── blog/                  # Payload read path for posts
│   ├── chat/                  # chatbot model, prompt, retrieval, guards
│   └── security/              # client IP, rate limiting, origin check, Turnstile, body limits
├── i18n/                      # next-intl routing / navigation / request
└── messages/{tr,en}.json      # UI strings
```

Tests sit next to the code they cover (`*.test.ts`).

## API protection

All public endpoints are same-origin only, rate-limited per client IP in process (`rate-limiter-flexible`), size-capped while the body streams in, and schema-validated with zod. The client IP is the `X-Real-IP` header the shared Caddy sets from the socket address; nothing client-supplied is trusted for it.

## Deployment

A Docker image behind the shared Caddy (`/opt/proxy`) on the DigitalOcean droplet; the SQLite file lives on the host (`/opt/acw/data/payload-data`).

- **CI** (`.github/workflows/ci.yml`): format, lint, type-check, tests, dependency audit, actionlint. It is the required check on `main`.
- **Deploy** (`.github/workflows/deploy.yml`, on push to `main`): copies the live DB to the runner for the prerender, builds the image with the DB as a bind-mounted build context (it never lands in a layer or the build cache), pushes `ghcr.io/jubstaaa/acw-istanbul:<sha>`, then `Jubstaaa/deploy-actions/compose` runs `docker compose up --wait` and rolls back automatically if the container never turns healthy.
- **Rollback**: run the Deploy workflow manually with `image_tag=<full commit sha>`.

See `deploy/README.md` for the droplet bootstrap.

## Dependency audit

CI runs `bun run audit` (`bun audit --audit-level=high`) and fails on any high or critical advisory.

`package.json` overrides `happy-dom` to `^21.0.4`: Payload 3.x pins `@lexical/headless` 0.50, which asks for `happy-dom` 20 (GHSA-834v-8h66-3h79, GHSA-c8p4-j97h-3vg8). Lexical 0.53 already uses `happy-dom` 21, and the site never runs Lexical's server-side HTML conversion, so the newer version is a drop-in. Drop the override once Payload ships `@lexical/headless` ≥ 0.53.
