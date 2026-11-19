# syntax=docker/dockerfile:1

# ─── payload-data ────────────────────────────────────────────────────────
# Placeholder for the live database the SSG build reads. CI replaces this stage
# with the named build context `payload-data` (the directory it scp'd the DB
# into), and the build stage bind-mounts it for the single RUN that needs it.
# A bind mount lands in no layer, so the DB (user password hashes, reset tokens)
# never reaches an image layer or the GitHub Actions layer cache.
FROM scratch AS payload-data

# ─── deps ────────────────────────────────────────────────────────────────
FROM oven/bun:1-alpine@sha256:da816670775f4c2b4e990b6b1847cf5540dcdc721a42033dd331ce7a88ba6a3b AS deps
RUN apk add --no-cache libc6-compat python3 make g++
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# ─── build ───────────────────────────────────────────────────────────────
FROM oven/bun:1-alpine@sha256:da816670775f4c2b4e990b6b1847cf5540dcdc721a42033dd331ce7a88ba6a3b AS build
RUN apk add --no-cache libc6-compat python3 make g++
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NODE_ENV=production
# NEXT_PUBLIC_* are inlined at build. SSG prerenders against the real acw.db,
# mounted from the payload-data stage above (CI fetches it from the droplet).
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ENV DATABASE_URI=file:./payload-data/acw.db
# Public analytics IDs — inlined into the client bundle at build (not secrets).
ENV NEXT_PUBLIC_GTM_ID=GTM-5BFN4GL
ENV NEXT_PUBLIC_GA_ID=G-VY8MFMRP5D
ENV NEXT_PUBLIC_GOOGLE_ADS_ID=AW-934639695
ENV NEXT_PUBLIC_CLARITY_ID=jint5slwej
ENV NEXT_PUBLIC_YANDEX_METRICA_ID=50424679
ENV NEXT_PUBLIC_FACEBOOK_PIXEL_ID=419110207626437
ENV NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAAD7iv0YVe7UOXg0b
# PAYLOAD_SECRET arrives as a BuildKit secret rather than ARG/ENV. Payload needs
# it to initialise while SSG prerenders against the real database, but an ARG is
# recorded in image history and an ENV is baked into image metadata, readable by
# anyone who can pull the image — for a Payload secret that means forging admin
# sessions. A secret mount exists only for the lifetime of this RUN and lands in
# no layer, which is also what silences Docker's SecretsUsedInArgOrEnv warning.
#
# It stays out of the final image either way: this is the build stage and only
# the runner stage below is pushed. At runtime the value comes from
# /opt/acw/.env on the droplet.
# The mount is read-write so SQLite can take its locks; anything written to it
# is discarded with the mount.
# Pending Payload migrations are applied to the database copy once, before the
# build: Next's page-data workers each initialise Payload in parallel, and left
# to prodMigrations they race for SQLite's write lock (SQLITE_BUSY) or apply the
# same migration twice. They then find nothing pending. Payload's CLI needs Node
# (its tsx loader hooks fail under Bun), so the binary is copied in off PATH and
# `bun run build` still runs on Bun.
COPY --from=node:26-alpine@sha256:6bd9ab43c0ec0190ca7b2d193906cb8b7edf6e7f4afa43ddeccd6452710bffb5 /usr/local/bin/node /opt/node/bin/node
RUN --mount=type=secret,id=payload_secret \
    --mount=type=bind,from=payload-data,target=/app/payload-data,rw \
    test -s /app/payload-data/acw.db \
        || { echo 'payload-data build context with acw.db is required' >&2; exit 1; } \
    && export PAYLOAD_SECRET="$(cat /run/secrets/payload_secret)" \
    && /opt/node/bin/node node_modules/payload/bin.js migrate \
    && bun run build

# ─── runner ──────────────────────────────────────────────────────────────
# Node (alpine/musl) running Next's standalone server — same base as webgooh, so
# sharp's musl libvips loads correctly. `output: 'standalone'` keeps idle RSS low.
FROM node:26-alpine@sha256:6bd9ab43c0ec0190ca7b2d193906cb8b7edf6e7f4afa43ddeccd6452710bffb5 AS runner
RUN apk add --no-cache libc6-compat
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 nextjs

COPY --from=build --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=build --chown=nextjs:nodejs /app/.next/static ./.next/static

# Next creates .next/cache itself at runtime, but only if it is allowed to: the
# app runs as nextjs, and standalone output does not ship the directory. Bind
# mounting anything under it makes Docker materialise the missing parents first,
# as root and before USER applies, and Next's own mkdir then fails with EACCES.
# It falls back to an in-memory cache that a container recreate throws away —
# on 2026-07-26 that reverted the live site to its build-time HTML while the
# Payload admin still showed the newer content.
#
# The compose file currently mounts the whole directory, whose host ownership
# already makes this writable, so this is defence in depth rather than load
# bearing: it keeps the image correct on its own, and correct again if the mount
# is ever narrowed back to a subdirectory. Next's with-docker example does the
# same thing and calls it "set the correct permission for prerender cache".
#
# /app/media is gone: uploads go to Spaces via @payloadcms/storage-s3, the host
# bind mount was already dropped, and the directory sat empty in the container.
RUN mkdir -p /app/payload-data /app/.next/cache/images \
    && chown -R nextjs:nodejs /app/payload-data /app/.next/cache

USER nextjs
EXPOSE 3000

CMD ["node", "server.js"]
