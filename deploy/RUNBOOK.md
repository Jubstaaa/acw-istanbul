# Runbook

What to do when production misbehaves. Every path goes through the Deploy workflow
where it can; hand steps on the droplet are the last resort. Host facts: the app lives
in `/opt/acw` on the shared droplet, the database is
`/opt/acw/data/payload-data/acw.db` (owned by uid 1001, the container user), and the
shared Caddy in `/opt/proxy` proxies `www.acwistanbul.com` to kamal-proxy on `127.0.0.1:3100`,
which routes it to the live container. The app is released with Kamal (`config/deploy.yml`).

## How a release works

1. A pull request's CI `image` job builds the image without any live data, starts it with the
   limits of `config/deploy.yml`, smoke-tests it and pushes it under the hash of the commit's
   tree with a build-provenance attestation.
2. After the merge, the Deploy workflow reuses that verified image when the tree matches
   (otherwise it runs the same CI), tags it `ghcr.io/jubstaaa/acw-istanbul:<sha>` and the
   `deploy` job (environment `production`) releases it with Kamal: it snapshots `acw.db` to
   `/opt/acw/snapshots/acw-<running sha>-<UTC>.sqlite` (5 kept), boots the new container next
   to the old one and switches kamal-proxy to it once `/api/health` answers 200, which needs the
   database and every migration of the release applied. Pending migrations run at container
   start.
3. Not healthy within 90 s: the app is stopped, the snapshot restored and the previous release
   started (`kamal rollback`). Healthy: the old container stops and the job requests every
   sitemap URL once (pages render on first request; a URL that fails turns the run red although
   the release stays live).

Migrations are tested in CI on an empty database only; on the real data the deploy's
snapshot and automatic rollback are the safety net, which is why migrations stay
additive (expand now, contract in a later release).

There is no downtime: the old container serves until the new one is healthy. For those few
seconds both use the database, so a release that runs a migration can make a request of the
old container fail with "database is locked" while the migration commits. Writes made between
the snapshot and an automatic rollback are lost; the window is the start-up time.

## A deploy failed

- Read the `deploy` job log: `::error::` lines name the step. `rolled back; production is
serving <sha>` means the site is up on the previous release and nothing else is needed
  beyond fixing the change.
- `ROLLBACK TO <sha> FAILED`: production is down. Go to "Roll back by hand" with that SHA;
  `docker ps -a --filter label=service=acw` on the droplet lists the release containers Kamal
  keeps (the last two), named `acw-web-<sha>`.
- Container logs: `ssh root@<droplet> docker logs --tail 200 $(docker ps -q --filter label=service=acw)`. Failed requests are
  JSON lines with `"msg":"request failed"` and the route.

## Roll back by hand

Image only (the older release runs on the current schema, the usual case with additive
migrations):

```bash
gh workflow run deploy.yml --ref main -f image_tag=<full 40-char sha>
```

Across a migration (the older release cannot run on the newer schema):

```bash
gh workflow run deploy.yml --ref main -f image_tag=<full sha> -f restore_snapshot=true
```

This puts back the newest snapshot taken while `<sha>` was live and **discards every
write made since** (CMS edits, new users). The replaced database stays next to it as
`acw.db.failed-<UTC>` for recovering those writes by hand. It refuses to run when
`<sha>` is already live or has no snapshot (older than 5 releases): then restore from
the nightly backup below.

## Restore from the nightly backup

The Cronicle job "droplet backup" (nightly) takes `sqlite3 .backup` copies of every
database plus a tar of `/opt` and uploads them encrypted to the
`webgooh-backups/encrypted/droplet/YYYY/MM/` bucket (rclone remote `spaces-crypt:`).

```bash
ssh root@<droplet>
rclone lsf spaces-crypt:encrypted/droplet/$(date -u +%Y/%m)/     # pick the archive
rclone copy spaces-crypt:encrypted/droplet/YYYY/MM/<archive> /root/restore/
# unpack it, then check the copy before using it:
sqlite3 /root/restore/db/acw.db 'pragma integrity_check'           # expect: ok
docker stop $(docker ps -q --filter label=service=acw)
mv data/payload-data/acw.db data/payload-data/acw.db.before-restore-$(date -u +%Y%m%dT%H%M%SZ)
rm -f data/payload-data/acw.db-wal data/payload-data/acw.db-shm data/payload-data/acw.db-journal
install -o 1001 -g 65533 -m 644 /root/restore/db/acw.db data/payload-data/acw.db
```

Then start the release again with the Deploy workflow (`image_tag=<sha of the stopped container>`,
without `restore_snapshot`) and check `https://www.acwistanbul.com/api/health`.

If the backup predates a migration the running image expects, the container applies it
at start; if it is newer than the image, deploy the matching SHA first.

## `/api/health` answers 503

The server log says which part failed: `health: database check failed` (the file is
missing, unreadable or locked: check ownership 1001 and free disk with `df -h /`) or
`health: migrations not applied` (the container started without applying them: look
for the migration error at the top of the container's log).

## Rotate `PAYLOAD_SECRET`

`/opt/acw/.env` is rendered by `infisical-agent` from the Infisical project for acw
(environment prod); never edit the file by hand. Change the value in Infisical; the
agent re-renders the file within a minute and restarts the container (`env-reload acw 1001`
in webgooh-stacks; the file is mounted read-only at `/run/secrets/app.env`, owned by uid 1001,
mode 0400). Every admin
session ends. The build does not use the secret, so nothing in GitHub changes.

## Forms or password-reset mail stop arriving

Mail leaves through the Cloudflare Worker in `deploy/email-relay` (outbound SMTP is
blocked on the droplet). Check `EMAIL_RELAY_URL` and `EMAIL_RELAY_TOKEN` in Infisical,
then the Worker's logs with `bunx wrangler tail` from `deploy/email-relay`. The Worker
deploys by hand: `bunx wrangler deploy` there; `bunx wrangler rollback` returns to the
previous version.

## Monitoring

- Container and host: Beszel (CPU, memory, disk, status) and DigitalOcean alert policies.
- Uptime: UptimeRobot. Point its keyword monitor at
  `https://www.acwistanbul.com/api/health` (expects `"status":"ok"`).
- The container logs rotate at 10 MB × 3 (`logging` in `config/deploy.yml`).
