# ACW İstanbul — acwistanbul.com

The legacy PHP (CodeIgniter) marketing site **and** the separate WordPress blog, rebuilt and merged into a **single modern Next.js application**. The corporate site and blog now share one design system and one codebase, with all original content preserved 1:1.

## Tech Stack

- **Next.js 16** (App Router, Turbopack) + **TypeScript**
- **Tailwind CSS v4** (design tokens in `src/app/globals.css`)
- **next-intl** — TR (default, no prefix) + EN (`/en`) i18n
- **Velite** — type-safe MDX content layer for the blog (222 posts)
- **Framer Motion** — hero slider, reveals, mobile menu, chat widget
- **Vercel AI SDK** + DigitalOcean Gradient — on-site AI chatbot with blog RAG (`llama3.3-70b-instruct` chat, `bge-m3` embeddings)
- **react-hook-form + zod** — contact form; **nodemailer** (Plesk SMTP) — transactional email
- **Bun** package manager · **ESLint + Prettier** (4-space, single quote, no semicolon)

## Features

- Home, About, What We Do, References (170 brand logos), Team (18 members with photos + bios), FAQ, Contact, Privacy, Careers (İnsan Kaynakları)
- 9 data-driven service pages
- Blog: list, post, category — 222 posts imported from WordPress to MDX (SSG)
- **AI chatbot** with access to all site content + blog articles (RAG), TR/EN
- Contact + CV application forms (Plesk SMTP, file attachments)
- Cookie consent, WhatsApp button, scroll-to-top, background music toggle
- SEO: per-page localized metadata, sitemap, robots, JSON-LD; original slugs preserved + legacy redirects
- Analytics-ready (GTM / GA4 via env), per-IP rate limiting on all API routes

## Getting Started

```bash
bun install
cp .env.example .env.local   # add keys (all optional for local dev)
bun dev                      # http://localhost:3000  (runs Velite, then Next)
bun run build && bun start   # production
bun run lint
```

## Environment Variables

All optional — the app runs without them (forms log instead of sending, chatbot returns 503).

| Variable                                                    | Purpose                                          |
| ----------------------------------------------------------- | ------------------------------------------------ |
| `SMTP_HOST`/`SMTP_PORT`/`SMTP_USER`/`SMTP_PASS`/`SMTP_FROM` | Contact / careers email delivery (Plesk SMTP)    |
| `FORM_TO_EMAIL`                                             | Recipient for contact / careers form submissions |
| `DO_INFERENCE_API_KEY`                                      | AI chatbot via DigitalOcean Gradient inference   |
| `DO_INFERENCE_BASE_URL`                                     | DigitalOcean Gradient inference endpoint         |
| `NEXT_PUBLIC_GTM_ID` / `NEXT_PUBLIC_GA_ID`                  | Analytics (legacy GTM was `GTM-5BFN4GL`)         |

The chatbot uses DigitalOcean Gradient inference exclusively (chat model `llama3.3-70b-instruct`, embeddings `bge-m3`), no fallback provider. Mail is sent from `admin@acwistanbul.com` (`SMTP_FROM`) and delivered to `acw@acwistanbul.com` (`FORM_TO_EMAIL`).

## Project Structure

```
src/
├── app/[locale]/          # all pages (tr/en) — original slugs preserved
│   ├── page.tsx           # home (hero → team → philosophy → about → services → references → faq → contact)
│   ├── [service]/         # 9 service pages (data-driven)
│   ├── hakkimizda, ekip, referanslar, neler-yapiyoruz, iletisim,
│   │   sikca-sorulan-sorular, insan-kaynaklari, gizlilik-politikasi
│   └── blog/              # list, [slug], kategori/[slug]
├── app/api/               # chat (AI), contact, careers — all rate-limited
├── components/            # ui / layout / sections / blog / contact / chatbot
├── content/               # site-content.json, team.json, categories.json, blog/*.mdx
├── lib/                   # content, blog (Velite), site-config, ai-model, rate-limit, …
├── i18n/                  # next-intl routing / navigation / request
└── messages/{tr,en}.json  # UI strings
```

## Content

- **Blog:** MDX files in `src/content/blog/` (Velite validates & compiles). Cover images in `public/images/blog/`.
- **Corporate/service copy:** `src/content/site-content.json` (TR/EN).
- **Nav, services, contact:** `src/lib/site-config.ts`.
- **Media** (logo, hero video, brand logos, team photos, music): `public/media/`.

## Deployment

Runs as a **Docker** container behind **Caddy** on a DigitalOcean Droplet. SQLite data and media live on a host-mounted volume (`/opt/acw/data`), so the app container itself is stateless.

- **Local dev:** `bun dev` (no Docker needed)
- **Local image build:** `docker build --build-arg NEXT_PUBLIC_SITE_URL=... --build-arg PAYLOAD_SECRET=... -t acw-app .`
- **Production:** every push to `main` triggers `.github/workflows/deploy.yml`, which builds the image, pushes it to GitHub Container Registry (GHCR), then SSHes into the droplet to `docker compose pull && docker compose up -d` — fully automatic.

See `deploy/README.md` for the one-time droplet bootstrap (Docker install, GHCR login, data directories, env file) and `deploy/.env.example` for the runtime env template used on the droplet.

## Dependency audit

CI runs `bun run audit` (`bun audit --audit-level=high`) and fails on any high or critical advisory, except these reviewed ones:

| Advisory                                 | Package                                                                | Why it is ignored                                                                                                                                                                                                      | Remove when                     |
| ---------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| GHSA-834v-8h66-3h79, GHSA-c8p4-j97h-3vg8 | `happy-dom` (via `@payloadcms/richtext-lexical` → `@lexical/headless`) | Only exploitable when parsing untrusted HTML; here only admins write content. Payload pins `@lexical/headless` 0.50, which requires `happy-dom` 20; the fix (21.0.4) arrives with a Payload release on lexical ≥ 0.53. | Payload moves to lexical ≥ 0.53 |
