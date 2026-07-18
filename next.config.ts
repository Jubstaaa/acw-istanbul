import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'
import { withPayload } from '@payloadcms/next/withPayload'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: 'www.acwistanbul.com' },
            { protocol: 'https', hostname: 'acwistanbul.com' },
        ],
    },
    // Hardening headers on every app-served route. The IIS/iisnode host sends
    // none by default and its web.config header sections are locked on this
    // Plesk plan, so they live in the app. HSTS is only honoured over HTTPS, so
    // it is inert on the http→https redirect hop.
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'X-XSS-Protection', value: '1; mode=block' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
                ],
            },
        ]
    },
    async redirects() {
        return [
            { source: '/index.php', destination: '/', permanent: true },
            // Blog is Turkish-only; funnel any EN blog URL to the single canonical TR page.
            { source: '/en/blog', destination: '/blog', permanent: true },
            { source: '/en/blog/:path*', destination: '/blog/:path*', permanent: true },
            {
                source: '/en/web-design-e-commerce',
                destination: '/en/web-tasarim-ve-e-ticaret-yazilim',
                permanent: true,
            },
            { source: '/en/branding-identity', destination: '/en/grafik-tasarim', permanent: true },
            {
                source: '/en/digital-platform',
                destination: '/en/sosyal-medya-yonetimi',
                permanent: true,
            },
            {
                source: '/en/advertising-photography',
                destination: '/en/reklam-fotografciligi',
                permanent: true,
            },
            {
                source: '/en/conventional-advertising',
                destination: '/en/tanitim-ve-reklam-filmi',
                permanent: true,
            },
            {
                source: '/en/pr-organization',
                destination: '/en/pr-ve-organizasyon',
                permanent: true,
            },
        ]
    },
}

export default withPayload(withNextIntl(nextConfig))
