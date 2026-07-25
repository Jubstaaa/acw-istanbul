import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'
import { withPayload } from '@payloadcms/next/withPayload'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

// Defense-in-depth against XSS: unknown script hosts, framing and form hijacking
// are blocked. 'unsafe-inline'/'unsafe-eval' stay because GTM and the analytics
// tags inject inline scripts; the allow-list is still what limits the blast
// radius. Keep in sync with src/components/analytics/analytics.tsx.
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
    // Google Ads posts conversions and remarketing hits to google.com/ccm and
    // /rmkt plus ad.doubleclick.net — without these the Ads tag loads but
    // reports nothing.
    "connect-src 'self' https://challenges.cloudflare.com https://www.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net https://ad.doubleclick.net https://googleads.g.doubleclick.net https://www.google.com https://www.googleadservices.com https://www.googletagmanager.com https://*.clarity.ms https://mc.yandex.ru https://mc.yandex.com wss://mc.yandex.com https://connect.facebook.net https://www.facebook.com",
    "frame-src 'self' https://challenges.cloudflare.com https://www.google.com https://www.googletagmanager.com https://td.doubleclick.net https://www.facebook.com",
    // The hero video and the ambience track come from the Spaces CDN, not the
    // app origin — without this host they are blocked outright.
    "media-src 'self' https://acw.fra1.cdn.digitaloceanspaces.com",
    "worker-src 'self' blob:",
    'upgrade-insecure-requests',
].join('; ')

const nextConfig: NextConfig = {
    output: 'standalone',
    poweredByHeader: false,
    images: {
        // Payload media and the public assets are absolute Spaces CDN URLs now,
        // so next/image needs the host allow-listed. Keep in sync with
        // S3_BUCKET/S3_REGION in src/payload.config.ts.
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'acw.fra1.cdn.digitaloceanspaces.com',
            },
        ],
    },
    // Hardening headers on every app-served route. Kept in-app so they apply
    // regardless of the reverse proxy in front. HSTS is only honoured over
    // HTTPS, so it is inert on the http→https redirect hop.
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    { key: 'Content-Security-Policy', value: csp },
                    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'X-XSS-Protection', value: '1; mode=block' },
                    {
                        key: 'Referrer-Policy',
                        value: 'strict-origin-when-cross-origin',
                    },
                    {
                        key: 'Strict-Transport-Security',
                        value: 'max-age=31536000',
                    },
                ],
            },
        ]
    },
    async redirects() {
        return [
            { source: '/index.php', destination: '/', permanent: true },
            // The old site had ~53 orphan /portfolio/<slug> case-study pages —
            // indexed by Google but linked from nowhere. Until they are back as
            // real content, funnel them to the references page so the indexed
            // URLs consolidate there instead of 404ing.
            {
                source: '/portfolio/:slug*',
                destination: '/referanslar',
                permanent: true,
            },
            {
                source: '/en/portfolio/:slug*',
                destination: '/en/referanslar',
                permanent: true,
            },
            // Blog is Turkish-only; funnel any EN blog URL to the single canonical TR page.
            { source: '/en/blog', destination: '/blog', permanent: true },
            {
                source: '/en/blog/:path*',
                destination: '/blog/:path*',
                permanent: true,
            },
        ]
    },
}

export default withPayload(withNextIntl(nextConfig))
