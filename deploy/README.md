# Droplet Bootstrap

One-time setup for the DigitalOcean droplet that runs the app. Its deploy settings are `config/deploy.yml` (Kamal 2). After this, every push to `main` runs `.github/workflows/deploy.yml`: it reuses the image the pull request built, smoke-tested and attested, and the `kamal` action of `Jubstaaa/deploy-actions` releases it (database snapshot through webgooh-stacks' `app-snapshot`, kamal-proxy switch on `/api/health`, automatic rollback of image and database). Day-to-day operations and incidents: `RUNBOOK.md`.

## 1. Install Docker

```bash
curl -fsSL https://get.docker.com | sh
```

On a small droplet, add swap so builds/runtime don't OOM:

```bash
fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab
```

## 2. Directories

```bash
mkdir -p /opt/acw/data/payload-data /opt/acw/cache
chown -R 1001:1001 /opt/acw/data /opt/acw/cache
```

The SQLite DB and Next's image cache are bind-mounted so they survive container recreation. Uploaded media lives in the Spaces bucket, not on the droplet. Snapshots go to `/opt/acw/snapshots` through `app-snapshot` from webgooh-stacks, which needs the `sqlite3` CLI on the host (`apt-get install sqlite3`).

## 3. Environment

`/opt/acw/.env` is rendered by `infisical-agent` from the acw project in Infisical (environment prod) mounted read-only into the container at `/run/secrets/app.env` (owned by uid 1001, mode 0400), and the container restarts when it changes. Never write the file by hand: add or change the key in Infisical. `.env.example` lists every key the app reads, with what it is for.

Kamal connects as the `deploy` user with the `KAMAL_SSH_KEY` of the `production` environment (a `restrict` key in webgooh-stacks). TLS and the reverse proxy are the shared Caddy in `/opt/proxy` (not part of this repo); its `www.acwistanbul.com` block forwards to kamal-proxy on `127.0.0.1:3100` and must keep setting `Cf-Connecting-IP` to `{remote_host}`, which the app's rate limiting relies on; kamal-proxy passes it through unchanged.

## 4. Firewall

There is no CDN in front of the droplet, so Caddy needs 80 and 443 open to the world — port 80 is not optional, Let's Encrypt validates over it (HTTP-01) and Caddy renews automatically.

```bash
ufw allow OpenSSH && ufw allow 80/tcp && ufw allow 443/tcp && ufw enable
```

The app publishes no port; only kamal-proxy, bound to `127.0.0.1`, reaches it, so it is never reachable except through Caddy.

## 5. Seed existing data (one-time)

Copy the current `acw.db` to `/opt/acw/data/payload-data/acw.db` (owned by uid 1001).

## 6. First run

Run the Deploy workflow (push to `main` or a manual dispatch). It logs in to GHCR with a job-scoped token, so the droplet needs no stored registry credentials.

## 7. DNS

Nameservers stay where they are (`ns1/ns2.medyaportakal.com`); only the records change. Canonical host is **www.acwistanbul.com** — Caddy 301s the apex to it.

| Type  | Name  | Value             |
| ----- | ----- | ----------------- |
| A     | `@`   | `178.128.204.198` |
| CNAME | `www` | `acwistanbul.com` |

The `www` CNAME already exists, so in practice only the apex A record has to be repointed. Do this **before** the first deploy, otherwise Caddy cannot get a certificate and will retry until DNS resolves.

Verify after propagation:

```bash
dig +short acwistanbul.com A      # 178.128.204.198
curl -sI https://www.acwistanbul.com | head -1
```

## 8. Turnstile

The bot challenge is a Cloudflare product but does not require the domain to be on Cloudflare DNS. In the Turnstile dashboard, the widget's **allowed hostnames** must list `acwistanbul.com` and `www.acwistanbul.com`, otherwise the challenge fails in production and every form/chat submission is rejected.

## GitHub settings (for the deploy workflow)

- Environment `production` (deployment branches: `main` only); the deploy job of the reusable `kamal-deploy` workflow runs in it.
- Environment secrets, under the names `kamal-deploy` requires: `DO_HOST`, `DO_KNOWN_HOSTS` (the pinned host key) and `KAMAL_SSH_KEY` (a dedicated key of the droplet's `deploy` user, listed in `host/home/deploy/.ssh/authorized_keys` of webgooh-stacks). The build reads no secret: `NEXT_PUBLIC_SITE_URL` is a literal in `ci.yml` and `deploy.yml`.
- GHCR push/pull uses the built-in `GITHUB_TOKEN`; no registry secret needed.
