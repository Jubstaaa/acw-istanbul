# syntax=docker/dockerfile:1

# hadolint ignore=DL3057
FROM oven/bun:1-alpine@sha256:da816670775f4c2b4e990b6b1847cf5540dcdc721a42033dd331ce7a88ba6a3b AS deps
RUN apk add --no-cache libc6-compat python3 make g++
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# hadolint ignore=DL3057
FROM oven/bun:1-alpine@sha256:da816670775f4c2b4e990b6b1847cf5540dcdc721a42033dd331ce7a88ba6a3b AS build
RUN apk add --no-cache libc6-compat python3 make g++
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NODE_ENV=production
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_GLITCHTIP_DSN
ENV NEXT_PUBLIC_GLITCHTIP_DSN=$NEXT_PUBLIC_GLITCHTIP_DSN
ARG NEXT_PUBLIC_GIT_SHA
ENV NEXT_PUBLIC_GIT_SHA=$NEXT_PUBLIC_GIT_SHA
ENV NEXT_PUBLIC_GTM_ID=GTM-5BFN4GL
ENV NEXT_PUBLIC_GA_ID=G-VY8MFMRP5D
ENV NEXT_PUBLIC_GOOGLE_ADS_ID=AW-934639695
ENV NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL=smA8CNDczuccEM_w1b0D
ENV NEXT_PUBLIC_CLARITY_ID=jint5slwej
ENV NEXT_PUBLIC_YANDEX_METRICA_ID=50424679
ENV NEXT_PUBLIC_FACEBOOK_PIXEL_ID=419110207626437
ENV NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAAD7iv0YVe7UOXg0b
COPY --from=node:26-alpine@sha256:454d0b047f8c94058fee4e5c4c05c6ff84eb61989321c334cbb6f343f295a9eb /usr/local/bin/node /opt/node/bin/node
SHELL ["/bin/ash", "-o", "pipefail", "-c"]
RUN PAYLOAD_SECRET="$(head -c 32 /dev/urandom | od -An -tx1 | tr -d ' \n')" \
    && export DATABASE_URI=file:/tmp/build.db PAYLOAD_SECRET \
    && /opt/node/bin/node node_modules/payload/bin.js migrate \
    && bun run build \
    && rm -f /tmp/build.db

# hadolint ignore=DL3057
FROM node:26-alpine@sha256:454d0b047f8c94058fee4e5c4c05c6ff84eb61989321c334cbb6f343f295a9eb AS dev
COPY --from=oven/bun:1-alpine@sha256:da816670775f4c2b4e990b6b1847cf5540dcdc721a42033dd331ce7a88ba6a3b /usr/local/bin/bun /usr/local/bin/bun
RUN apk add --no-cache libc6-compat git \
    && ln -s bun /usr/local/bin/bunx \
    && git config --system safe.directory /workspace \
    && install -d -o node -g node /workspace/node_modules /workspace/deploy/email-relay/node_modules /workspace/.next /workspace/payload-data
# Not /app: eslint-plugin-next skips its beforeInteractive rule for any path containing /app/,
# which would flag the repository's eslint-disable for that rule as unused.
WORKDIR /workspace
USER node
EXPOSE 3000
# The email relay Worker has its own lockfile; lint and knip resolve its imports.
ENTRYPOINT ["sh", "-c", "bun install --frozen-lockfile && bun install --frozen-lockfile --cwd deploy/email-relay && exec \"$@\"", "--"]
CMD ["bun", "run", "dev"]

FROM node:26-alpine@sha256:454d0b047f8c94058fee4e5c4c05c6ff84eb61989321c334cbb6f343f295a9eb AS runner
LABEL service=acw
RUN apk upgrade --no-cache \
    && apk add --no-cache libc6-compat \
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

RUN mkdir -p /app/payload-data /app/.next/cache/images \
    && chown -R nextjs:nodejs /app/payload-data /app/.next/cache

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --start-interval=2s --retries=3 \
    CMD ["sh", "-c", "wget -q -O /dev/null -T 3 \"http://$HOSTNAME:3000/api/health\""]

CMD ["sh", "-c", "rm -rf /app/.next/cache/fetch-cache && exec node --env-file-if-exists=/run/secrets/app.env server.js"]
