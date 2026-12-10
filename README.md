# ACW İstanbul

The acwistanbul.com corporate site and blog in one Next.js application with Payload CMS, replacing the former PHP site and WordPress blog with all their content preserved.

## Architecture

```mermaid
flowchart LR
    visitor[Visitor] --> caddy["Shared Caddy<br/>DigitalOcean droplet"]
    caddy --> app["Next.js 16 + Payload 3<br/>Docker container"]
    app --> db[("SQLite<br/>on the host")]
    app --> spaces[("DigitalOcean Spaces<br/>uploads")]
    app --> inference["DigitalOcean inference<br/>chatbot"]
    app --> relay["email-relay<br/>Cloudflare Worker"]
    app --> glitchtip[GlitchTip]
```

- One container serves the public pages (Turkish at the root, English under `/en`, the blog in Turkish only) and the Payload admin at `/admin`, where posts, services, team, references, FAQ, landing pages and site settings are edited.
- The chatbot answers with the AI SDK on DigitalOcean inference, using retrieval over the blog (`src/lib/chat`). The contact and careers forms send mail through the Worker in `deploy/email-relay`, with SMTP as a fallback. Turnstile guards the forms and the chat.
- Content lives in the SQLite file on the droplet and uploads in a Spaces bucket. Pages that read the CMS render on their first request, so a build needs no content.

## Getting started

Requires Docker only.

```sh
cp .env.example .env
docker compose up --watch
```

Set `PAYLOAD_SECRET` in `.env` first (`openssl rand -hex 32`); Payload does not start without it. This installs the dependencies of the app and of `deploy/email-relay` inside the container and starts `next dev` on `http://localhost:3000`; saving a file reloads the page, and changing `package.json` or `bun.lock` restarts the container. The SQLite database lives in the `payload-data` volume at `/workspace/payload-data/acw.db`.

Open `http://localhost:3000/admin`, create the first admin user and fill in the site settings. `/api/health` answers 503 in development, because it requires the committed migrations and development pushes the schema instead.

Install the lefthook hooks of [`@jubstaa/config`](https://github.com/Jubstaaa/configs) once; in the container they run `generate` (`next typegen`), then ESLint and Prettier on the staged files before each commit, and `typecheck` before each push:

```sh
docker compose run --rm dev bunx lefthook install
```

### Environment

`.env.example` lists every variable with a comment. Without the inference keys the chatbot answers 503, and without mail settings the forms cannot deliver. In production `TURNSTILE_SECRET` and `PAYLOAD_SECRET` are required: a missing or test Turnstile secret makes every form and chat request fail closed.

## Development

```sh
docker compose run --rm dev bun run verify
docker compose run --rm dev bun run migrate:check
docker compose run --rm dev bun run generated:check
```

`verify`, `migrate:check`, `generated:check` and `audit` are the CI gate. A production build needs an empty migrated database first: `NODE_ENV=production bun run migrate` under Node 26, then `bun run build`.

- **Tests** sit next to their code and run with `--isolate`, so a `mock.module` never leaks between files. `bunfig.toml` holds the per-file coverage floor.
- **Migrations.** Production never pushes schema: `src/migrations` is the only way a change reaches the live database, and pending migrations run at server start. After a Payload upgrade or a collection change, run `docker compose run --rm dev bun run migrate:create <name>`, review the SQL and commit it; `migrate:check` fails when config and migrations disagree. Keep migrations additive (expand, then contract) so the previous image still runs. Never run `migrate` against a database that development pushed to.
- **Payload's CLI runs on Node 26**, not Bun, because its `tsx` loader hooks fail under Bun.
- **API protection.** Public endpoints are same-origin only, rate-limited per client IP in process, size-capped while the body streams and validated with Zod. The client IP is the `CF-Connecting-IP` header, set by the shared Caddy today and by Cloudflare behind the tunnel.
- **`Critical-CH`** is narrowed to `/admin`: on public pages it would make Chrome restart the first navigation.
- **No CMS page may be rendered at build**, or it would serve the build's empty database; the image job fails when it finds one.
- **Overrides.** `happy-dom` (Payload pins a vulnerable Lexical dependency) and `dompurify` (Monaco pins 3.4.17). Drop them once Payload ships `@lexical/headless` 0.53 or later and Monaco depends on DOMPurify 3.5 or later.
- **Error reporting.** Errors only, without request details, user or IP, go to GlitchTip (`errors.webgooh.tech`) through `@sentry/nextjs` with the options of `@jubstaa/glitchtip`. `GLITCHTIP_DSN` and `NEXT_PUBLIC_GLITCHTIP_DSN` are optional.
- **Lighthouse** audits the live site every Monday, because a pull request's image starts with an empty database. The brand yellow on white fails colour contrast on the service pages by design.

## Deployment

A pull request builds the image (migrated on an empty database, started with the limits of `config/deploy.yml`, smoke-tested and scanned with Trivy) and pushes it under its tree hash with a build-provenance attestation. A push to `main` runs CI again, then the reusable `kamal-deploy` workflow of [deploy-actions](https://github.com/Jubstaaa/deploy-actions) reuses that verified image when the tree matches (otherwise it builds and attests it on `main`), and [Kamal](https://kamal-deploy.org) releases it under a lock shared by every app on the droplet. A commit that changes nothing the image is built from deploys nothing. After a release a job warms the page cache from the sitemap, and a Playwright smoke test checks the main pages of the live site in Chromium, Firefox and WebKit at desktop and mobile sizes. Kamal snapshots the database, boots the new container next to the old one, switches kamal-proxy once `/api/health` passes, and rolls back image and database together when the release never turns healthy.

To roll back, run the Deploy workflow with `version=<commit sha>`, adding `restore-snapshot=true` when that release predates a migration. See `deploy/RUNBOOK.md` and `deploy/README.md`.

Pipeline decisions the workflows cannot explain:

- The image is pushed by SHA only; `:latest` moves on the host after the release is healthy, never from CI. A deploy is never cancelled mid-way.
- `NEXT_PUBLIC_SITE_URL` is a literal in the workflow, not a variable, so a run by a bot with restricted access builds the same image.
- gitleaks scans every commit of a pull request, so a secret added and removed within the branch is still caught; it runs with `safe.directory` or git would refuse the checkout and scan nothing.
- Renovate merges patch and minor updates through GitHub auto-merge. Majors, GitHub Actions, the Docker base image, and Payload, Next, React and Tailwind wait for a human, because they run next to the deploy secrets or can need a migration.
- `--max-warnings 0` and jscpd's 3 percent are ratchets: they only ever go down.

## License

The source code is MIT licensed. The ACW İstanbul name, logo, photographs and site content are not part of the license and stay with their owners.
