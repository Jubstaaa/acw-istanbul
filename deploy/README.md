# Droplet Bootstrap

One-time setup for the DigitalOcean droplet that runs `docker-compose.yml`. After this, every push to `main` triggers `.github/workflows/deploy.yml`, which builds the image, pushes it to GHCR, and SSHes in to `docker compose pull && docker compose up -d`.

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
mkdir -p /opt/acw/data/payload-data /opt/acw/data/media
```

`data/` is bind-mounted so the SQLite DB and uploaded media survive container recreation.

## 3. Copy config onto the droplet

From the repo into `/opt/acw/`:

- `docker-compose.yml`
- `Caddyfile`
- `deploy/.env.example` → `/opt/acw/.env` (fill in real secrets, never commit)

## 4. Firewall

There is no CDN in front of the droplet, so Caddy needs 80 and 443 open to the world — port 80 is not optional, Let's Encrypt validates over it (HTTP-01) and Caddy renews automatically.

```bash
ufw allow OpenSSH && ufw allow 80/tcp && ufw allow 443/tcp && ufw enable
```

The app itself is published on `127.0.0.1:3000` only, so it is never reachable except through Caddy.

## 5. Seed existing data (one-time)

Copy the current `acw.db` and `media/` into:

```
/opt/acw/data/payload-data/acw.db
/opt/acw/data/media/
```

## 6. First run

The deploy workflow logs in to GHCR automatically each run. For a manual first pull, authenticate once with a GitHub token that has `read:packages`:

```bash
echo "$GH_TOKEN" | docker login ghcr.io -u <github-user> --password-stdin
cd /opt/acw
docker compose pull
docker compose up -d
```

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

`DROPLET_HOST`, `DROPLET_USER`, `DROPLET_SSH_KEY` (a dedicated deploy keypair whose public key is in the droplet's `~/.ssh/authorized_keys`), `PAYLOAD_SECRET`, `NEXT_PUBLIC_SITE_URL`. GHCR push/pull uses the built-in `GITHUB_TOKEN` — no registry secret needed.
