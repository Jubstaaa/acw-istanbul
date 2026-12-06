import type { NextConfig } from 'next'

import { withPayload } from '@payloadcms/next/withPayload'
import createNextIntlPlugin from 'next-intl/plugin'

import { CDN_BASE } from './src/lib/cdn'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

const csp = [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'self'",
    "form-action 'self'",

    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://www.googletagmanager.com https://www.google-analytics.com https://*.clarity.ms https://mc.yandex.ru https://mc.yandex.com https://connect.facebook.net https://www.google.com https://www.gstatic.com https://www.googleadservices.com https://googleads.g.doubleclick.net",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",

    "connect-src 'self' https://errors.webgooh.tech/api/ https://challenges.cloudflare.com https://www.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net https://ad.doubleclick.net https://googleads.g.doubleclick.net https://www.google.com https://www.googleadservices.com https://www.googletagmanager.com https://*.clarity.ms https://mc.yandex.ru https://mc.yandex.com wss://mc.yandex.com https://connect.facebook.net https://www.facebook.com https://*.conversionsapigateway.com https://mpc2-prod-28-is5qnl632q-ue.a.run.app",
    "frame-src 'self' https://challenges.cloudflare.com https://www.google.com https://www.googletagmanager.com https://td.doubleclick.net https://www.facebook.com https://mc.yandex.com",

    `media-src 'self' ${CDN_BASE}`,
    "worker-src 'self' blob:",
    'upgrade-insecure-requests',
].join('; ')

const nextConfig: NextConfig = {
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
        remotePatterns: [
            {
                hostname: new URL(CDN_BASE).hostname,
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

            { destination: '/blog', permanent: true, source: '/en/blog' },
            {
                destination: '/blog/:path*',
                permanent: true,
                source: '/en/blog/:path*',
            },

            ...['png', 'jpg', 'jpeg', 'webp'].map(ext => ({
                destination: `${CDN_BASE}/media/:name.webp`,
                permanent: true as const,
                source: `/api/media/file/:name.${ext}`,
            })),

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

function adminOnlyClientHints(config: NextConfig): NextConfig {
    const { headers } = config
    if (!headers) return config
    return {
        ...config,
        async headers() {
            return (await headers()).map(rule =>
                rule.headers.some(h => h.key === 'Critical-CH')
                    ? { ...rule, source: '/admin/:path*' }
                    : rule
            )
        },
    }
}

export default adminOnlyClientHints(withPayload(withNextIntl(nextConfig)))
