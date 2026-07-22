# Droplet Bootstrap

One-time setup for the DigitalOcean droplet that runs `docker-compose.yml`. GitHub Actions (`.github/workflows/deploy.yml`) handles every deploy after this is done once.

## 1. Install Docker

```bash
curl -fsSL https://get.docker.com | sh
apt-get install -y docker-compose-plugin
```

## 2. Log in to the DO Container Registry

```bash
docker login registry.digitalocean.com
```

Use a DigitalOcean API token as the password (see Phase 0 prerequisites).

## 3. Create the data directories

```bash
mkdir -p /opt/acw/data/payload-data /opt/acw/data/media
```

These are bind-mounted into the app container so the SQLite DB and uploaded media survive container recreation.

## 4. Copy the compose files onto the droplet

From the repo, copy these three files into `/opt/acw/`:

- `docker-compose.yml`
- `Caddyfile`
- `deploy/.env.example` → `/opt/acw/.env` (fill in real secrets, never commit this)

## 5. Seed existing data (one-time)

Copy the existing `payload-data/acw.db` and `media/` from the current server into:

```
/opt/acw/data/payload-data/acw.db
/opt/acw/data/media/
```

## 6. First run

```bash
cd /opt/acw
docker compose pull
docker compose up -d
```

## 7. DNS cutover

Point `SITE_DOMAIN` (from `.env`) at the droplet's IP once ready. Caddy handles TLS automatically on first request to that domain.

After this, every push to `main` triggers the `deploy` GitHub Action, which builds the image, pushes it to the registry, and SSHes in to run `docker compose pull && docker compose up -d`.
