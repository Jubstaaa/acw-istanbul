FROM oven/bun:1-debian AS base
WORKDIR /app

FROM base AS deps
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NODE_ENV=production
# NEXT_PUBLIC_* are inlined at build. SSG prerenders against the real acw.db
# copied into the build context (CI fetches it from the droplet beforehand), so
# static pages are generated with live content; the DB is not copied to runner.
ARG NEXT_PUBLIC_SITE_URL
ARG PAYLOAD_SECRET
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ENV PAYLOAD_SECRET=$PAYLOAD_SECRET
ENV DATABASE_URI=file:./payload-data/acw.db
# Public analytics IDs — inlined into the client bundle at build (not secrets).
# Changing these here is the only thing that works: the runtime .env on the
# droplet cannot override an inlined NEXT_PUBLIC_* value.
# GTM is intentionally empty: the GTM-5BFN4GL container has no tags defined
# ("tags":[]), so it cost 109KB and ~215ms of main-thread time for nothing.
# Put the ID back once tags are actually configured in the GTM console.
ENV NEXT_PUBLIC_GTM_ID=
ENV NEXT_PUBLIC_GA_ID=G-VY8MFMRP5D
ENV NEXT_PUBLIC_GOOGLE_ADS_ID=AW-934639695
ENV NEXT_PUBLIC_CLARITY_ID=jint5slwej
ENV NEXT_PUBLIC_YANDEX_METRICA_ID=50424679
ENV NEXT_PUBLIC_FACEBOOK_PIXEL_ID=419110207626437
ENV NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAAD7iv0YVe7UOXg0b
RUN bun run build

# Runner on Node (glibc slim) — the leanest production path for a long-running
# Next server. `output: 'standalone'` traces only the files the server needs, so
# node_modules is not shipped whole; this is what drops idle RSS to ~a tenth of
# `bun run start`. node:22-slim (Debian/glibc) matches the Bun-debian build base,
# so native modules like sharp keep their ABI.
FROM node:22-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

RUN groupadd --system --gid 1001 nodejs \
    && useradd --system --uid 1001 --gid nodejs nextjs

COPY --from=build /app/public ./public
COPY --from=build --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=build --chown=nextjs:nodejs /app/.next/static ./.next/static

RUN mkdir -p /app/payload-data /app/media \
    && chown -R nextjs:nodejs /app/payload-data /app/media

USER nextjs
EXPOSE 3000

CMD ["node", "server.js"]
