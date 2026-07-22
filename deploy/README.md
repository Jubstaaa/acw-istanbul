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
mkdir -p /opt/acw/data/payload-data /opt/acw/data/media /opt/acw/certs
```

`data/` is bind-mounted so the SQLite DB and uploaded media survive container recreation.

## 3. Copy config onto the droplet

From the repo into `/opt/acw/`:

- `docker-compose.yml`
- `Caddyfile`
- `deploy/.env.example` → `/opt/acw/.env` (fill in real secrets, never commit)

## 4. Cloudflare Origin Certificate

The image is served over HTTPS to Cloudflare (SSL mode **Full (strict)**). In Cloudflare → SSL/TLS → Origin Server → **Create Certificate**, then save the two PEM blocks on the droplet:

```
/opt/acw/certs/origin.pem   (certificate)
/opt/acw/certs/origin.key   (private key)   chmod 600
```

`Caddyfile` references these; it also restricts the origin to Cloudflare IP ranges (nobody can bypass CF by hitting the droplet IP).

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

## 7. Cloudflare DNS

- DNS → A record `@` → droplet IP, **Proxied (orange)**
- SSL/TLS → **Full (strict)**
- Turn DNSSEC off during the nameserver migration; re-enable via Cloudflare afterwards.

## GitHub secrets (for the deploy workflow)

`DROPLET_HOST`, `DROPLET_USER`, `DROPLET_SSH_KEY` (a dedicated deploy keypair whose public key is in the droplet's `~/.ssh/authorized_keys`), `PAYLOAD_SECRET`, `NEXT_PUBLIC_SITE_URL`. GHCR push/pull uses the built-in `GITHUB_TOKEN` — no registry secret needed.
