# syntax=docker/dockerfile:1

# ─── deps ────────────────────────────────────────────────────────────────
# hadolint ignore=DL3057
FROM oven/bun:1-alpine@sha256:da816670775f4c2b4e990b6b1847cf5540dcdc721a42033dd331ce7a88ba6a3b AS deps
RUN apk add --no-cache libc6-compat python3 make g++
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# ─── build ───────────────────────────────────────────────────────────────
# hadolint ignore=DL3057
FROM oven/bun:1-alpine@sha256:da816670775f4c2b4e990b6b1847cf5540dcdc721a42033dd331ce7a88ba6a3b AS build
RUN apk add --no-cache libc6-compat python3 make g++
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NODE_ENV=production
# NEXT_PUBLIC_* are inlined at build.
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
# Public analytics IDs — inlined into the client bundle at build (not secrets).
ENV NEXT_PUBLIC_GTM_ID=GTM-5BFN4GL
ENV NEXT_PUBLIC_GA_ID=G-VY8MFMRP5D
ENV NEXT_PUBLIC_GOOGLE_ADS_ID=AW-934639695
ENV NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL=smA8CNDczuccEM_w1b0D
ENV NEXT_PUBLIC_CLARITY_ID=jint5slwej
ENV NEXT_PUBLIC_YANDEX_METRICA_ID=50424679
ENV NEXT_PUBLIC_FACEBOOK_PIXEL_ID=419110207626437
ENV NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAAD7iv0YVe7UOXg0b
# The build never sees live data or the live secret. Pages that read the CMS
# are rendered on their first request and cached from then on (their
# generateStaticParams return no paths), so the build only needs Payload to
# start: an empty database migrated here and a random secret that dies with
# this RUN. Migrating first matters: Next's page-data workers each initialise
# Payload in parallel, and left to prodMigrations they race to apply the same
# migration. Payload's CLI needs Node (its tsx loader hooks fail under Bun), so
# the binary is copied in off PATH and `bun run build` still runs on Bun.
COPY --from=node:26-alpine@sha256:6bd9ab43c0ec0190ca7b2d193906cb8b7edf6e7f4afa43ddeccd6452710bffb5 /usr/local/bin/node /opt/node/bin/node
SHELL ["/bin/ash", "-o", "pipefail", "-c"]
RUN PAYLOAD_SECRET="$(head -c 32 /dev/urandom | od -An -tx1 | tr -d ' \n')" \
    && export DATABASE_URI=file:/tmp/build.db PAYLOAD_SECRET \
    && /opt/node/bin/node node_modules/payload/bin.js migrate \
    && bun run build \
    && rm -f /tmp/build.db

# ─── runner ──────────────────────────────────────────────────────────────
# Node (alpine/musl) running Next's standalone server — same base as webgooh, so
# sharp's musl libvips loads correctly. `output: 'standalone'` keeps idle RSS low.
FROM node:26-alpine@sha256:6bd9ab43c0ec0190ca7b2d193906cb8b7edf6e7f4afa43ddeccd6452710bffb5 AS runner
# The server never runs npm, and the copy bundled with the base image carries
# its own vulnerable dependencies (undici, brace-expansion), so it goes.
# The openssl upgrade is interim: alpine 3.24.4 in the base image still ships
# 3.5.9-r0 (CVE-2026-124709); drop it once a base digest carries the fix.
RUN apk add --no-cache libc6-compat \
    && apk upgrade --no-cache libssl3 libcrypto3 \
    && rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
        /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 nextjs

COPY --from=build --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=build --chown=nextjs:nodejs /app/public ./public
COPY --from=build --chown=nextjs:nodejs /app/.next/static ./.next/static

# Next creates .next/cache itself at runtime, but only if it is allowed to: the
# app runs as nextjs, and standalone output does not ship the directory. Bind
# mounting anything under it makes Docker materialise the missing parents first,
# as root and before USER applies, and Next's own mkdir then fails with EACCES.
# It falls back to an in-memory cache that a container recreate throws away —
# on 2026-07-26 that reverted the live site to its build-time HTML while the
# Payload admin still showed the newer content.
#
# The compose file mounts the whole directory, whose host ownership already
# makes this writable, so this is defence in depth rather than load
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

# /api/health reads the database and checks the migrations, so "healthy" means
# the app can serve its content, not just that a prerendered page answers.
# next-server binds the container's own address, not loopback, and wget here is
# BusyBox (-T is its timeout).
HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --start-interval=2s --retries=3 \
    CMD ["sh", "-c", "wget -q -O /dev/null -T 3 \"http://$HOSTNAME:3000/api/health\""]

# The data cache (fetch-cache: every CMS read) is emptied on each start. Its
# tag invalidations live only in the server's memory, so an entry written
# before an edit would count as fresh again after a restart if the edit came
# just before it. The image cache next to it is kept.
CMD ["sh", "-c", "rm -rf /app/.next/cache/fetch-cache && exec node server.js"]
