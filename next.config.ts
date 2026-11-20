import type { NextConfig } from 'next'

import { withPayload } from '@payloadcms/next/withPayload'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

// Kept in sync with S3_BUCKET/S3_REGION in src/payload.config.ts, which this
// file cannot import (evaluated before the tsconfig path aliases exist).
const CDN_BASE = 'https://acw.fra1.cdn.digitaloceanspaces.com'

// Defense-in-depth against XSS: unknown script hosts, framing and form hijacking
// are blocked. 'unsafe-inline'/'unsafe-eval' stay because GTM and the analytics
// tags inject inline scripts; the allow-list is still what limits the blast
// radius. The vendor hosts are only contacted after cookie consent. Keep in
// sync with src/components/analytics/analytics.tsx.
const csp = [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'self'",
    "form-action 'self'",
    // *.clarity.ms, not just www: the tag bootstraps from scripts.clarity.ms.
    // Yandex loads tag.js from mc.yandex.ru but then hands off to mc.yandex.com.
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://www.googletagmanager.com https://www.google-analytics.com https://*.clarity.ms https://mc.yandex.ru https://mc.yandex.com https://connect.facebook.net https://www.google.com https://www.gstatic.com https://www.googleadservices.com https://googleads.g.doubleclick.net",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    // The Meta Pixel forwards events to its Conversions API Gateway: the
    // conversionsapigateway.com endpoint and this pixel's Cloud Run instance
    // (exact host only — *.run.app would admit any Cloud Run app). Both are
    // reached only after marketing consent.
    // Google Ads posts conversions and remarketing hits to google.com/ccm and
    // /rmkt plus ad.doubleclick.net — without these the Ads tag loads but
    // reports nothing.
    "connect-src 'self' https://challenges.cloudflare.com https://www.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net https://ad.doubleclick.net https://googleads.g.doubleclick.net https://www.google.com https://www.googleadservices.com https://www.googletagmanager.com https://*.clarity.ms https://mc.yandex.ru https://mc.yandex.com wss://mc.yandex.com https://connect.facebook.net https://www.facebook.com https://*.conversionsapigateway.com https://mpc2-prod-28-is5qnl632q-ue.a.run.app",
    "frame-src 'self' https://challenges.cloudflare.com https://www.google.com https://www.googletagmanager.com https://td.doubleclick.net https://www.facebook.com https://mc.yandex.com",
    // The hero video and the ambience track come from the Spaces CDN, not the
    // app origin — without this host they are blocked outright.
    "media-src 'self' https://acw.fra1.cdn.digitaloceanspaces.com",
    "worker-src 'self' blob:",
    'upgrade-insecure-requests',
].join('; ')

const nextConfig: NextConfig = {
    // Hardening headers on every app-served route. Kept in-app so they apply
    // regardless of the reverse proxy in front. HSTS is only honoured over
    // HTTPS, so it is inert on the http→https redirect hop.
    async headers() {
        return [
            {
                headers: [
                    { key: 'Content-Security-Policy', value: csp },
                    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    {
                        key: 'Permissions-Policy',
                        value: 'camera=(), microphone=(), geolocation=()',
                    },
                    // allow-popups keeps the share buttons' windows working.
                    {
                        key: 'Cross-Origin-Opener-Policy',
                        value: 'same-origin-allow-popups',
                    },
                    {
                        key: 'Referrer-Policy',
                        value: 'strict-origin-when-cross-origin',
                    },
                    {
                        key: 'Strict-Transport-Security',
                        value: 'max-age=31536000',
                    },
                ],
                source: '/:path*',
            },
        ]
    },
    images: {
        // Payload media and the public assets are absolute Spaces CDN URLs now,
        // so next/image needs the host allow-listed. Keep in sync with
        // S3_BUCKET/S3_REGION in src/payload.config.ts.
        remotePatterns: [
            {
                hostname: 'acw.fra1.cdn.digitaloceanspaces.com',
                protocol: 'https',
            },
        ],
    },
    output: 'standalone',
    poweredByHeader: false,
    async redirects() {
        return [
            { destination: '/', permanent: true, source: '/index.php' },
            {
                destination: '/insan-kaynaklari',
                permanent: true,
                source: '/insankaynaklari',
            },
            {
                destination: '/en/insan-kaynaklari',
                permanent: true,
                source: '/en/insankaynaklari',
            },
            // The old site had ~53 orphan /portfolio/<slug> case-study pages —
            // indexed by Google but linked from nowhere. Until they are back as
            // real content, funnel them to the references page so the indexed
            // URLs consolidate there instead of 404ing.
            {
                destination: '/referanslar',
                permanent: true,
                source: '/portfolio/:slug*',
            },
            {
                destination: '/en/referanslar',
                permanent: true,
                source: '/en/portfolio/:slug*',
            },
            // Blog is Turkish-only; funnel any EN blog URL to the single canonical TR page.
            { destination: '/blog', permanent: true, source: '/en/blog' },
            {
                destination: '/blog/:path*',
                permanent: true,
                source: '/en/blog/:path*',
            },
            // Everything below now lives in the Spaces bucket. Until recently
            // /api/media/file/<name> was the real public URL of every upload —
            // it is what Google has indexed — and it now returns 500 rather
            // than 404, because the S3 adapter deliberately installs no static
            // handler when access control is disabled. That is the worst answer
            // to give a crawler, so map the old URLs onto the CDN instead.
            //
            // The re-encode to webp kept every basename and changed only the
            // extension, so one rule per old extension recovers all of them.
            // (Spelled out rather than a single regex alternation: Next rejects
            // the unnamed groups that would need — it fails the build, loudly.)
            ...['png', 'jpg', 'jpeg', 'webp'].map(ext => ({
                destination: `${CDN_BASE}/media/:name.webp`,
                permanent: true as const,
                source: `/api/media/file/:name.${ext}`,
            })),
            // Name-preserved moves: the presentation PDF is linked from the nav
            // so it is plausibly bookmarked; the video and audio were referenced
            // from the markup and JSON-LD.
            {
                destination: `${CDN_BASE}/static/acw-sunum.pdf`,
                permanent: true,
                source: '/acw-sunum.pdf',
            },
            {
                destination: `${CDN_BASE}/static/media/acwistanbul.mp3`,
                permanent: true,
                source: '/media/acwistanbul.mp3',
            },
            {
                destination: `${CDN_BASE}/static/media/video/:path*`,
                permanent: true,
                source: '/media/video/:path*',
            },
        ]
    },
}

export default withPayload(withNextIntl(nextConfig))
