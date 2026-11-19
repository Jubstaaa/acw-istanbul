# Droplet Bootstrap

One-time setup for the DigitalOcean droplet that runs `docker-compose.yml`. After this, every push to `main` triggers `.github/workflows/deploy.yml`, which builds a SHA-tagged image, pushes it to GHCR, and releases it with `Jubstaaa/deploy-actions/compose` (`docker compose up --wait`, automatic rollback to the previous tag if the container never turns healthy).

## 1. Install Docker

```bash
curl -fsSL https://get.docker.com | sh
```

Ships the compose plugin. On a small droplet, add swap so builds/runtime don't OOM:

```bash
fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab
```

## 2. Directories

```bash
mkdir -p /opt/acw/data/payload-data /opt/acw/cache
chown -R 1001:1001 /opt/acw/data /opt/acw/cache
```

The SQLite DB and Next's cache are bind-mounted so they survive container recreation. Uploaded media lives in the Spaces bucket, not on the droplet.

## 3. Copy config onto the droplet

From the repo into `/opt/acw/`:

- `.env.example` → `/opt/acw/.env` (fill in real secrets, never commit)

The deploy job copies `docker-compose.yml` itself on every release. TLS and the reverse proxy are the shared Caddy in `/opt/proxy` (not part of this repo); its `www.acwistanbul.com` block must keep setting `X-Real-IP` and `X-Forwarded-For` to `{remote_host}`, which the app's rate limiting relies on.

## 4. Firewall

There is no CDN in front of the droplet, so Caddy needs 80 and 443 open to the world — port 80 is not optional, Let's Encrypt validates over it (HTTP-01) and Caddy renews automatically.

```bash
ufw allow OpenSSH && ufw allow 80/tcp && ufw allow 443/tcp && ufw enable
```

The app itself is published on `127.0.0.1:3000` only, so it is never reachable except through Caddy.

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

The `www` CNAME already exists, so in practice only the apex A record has to be repointed. Do this **before** the first `docker compose up`, otherwise Caddy cannot get a certificate and will retry until DNS resolves.

Verify after propagation:

```bash
dig +short acwistanbul.com A      # 178.128.204.198
curl -sI https://www.acwistanbul.com | head -1
```

## 8. Turnstile

The bot challenge is a Cloudflare product but does not require the domain to be on Cloudflare DNS. In the Turnstile dashboard, the widget's **allowed hostnames** must list `acwistanbul.com` and `www.acwistanbul.com`, otherwise the challenge fails in production and every form/chat submission is rejected.

## GitHub secrets (for the deploy workflow)

`DROPLET_HOST`, `DROPLET_USER`, `DROPLET_SSH_KEY` (a dedicated deploy keypair whose public key is in the droplet's `~/.ssh/authorized_keys`), `DROPLET_KNOWN_HOSTS` (the pinned host key), `PAYLOAD_SECRET`, `NEXT_PUBLIC_SITE_URL`. GHCR push/pull uses the built-in `GITHUB_TOKEN` — no registry secret needed.
