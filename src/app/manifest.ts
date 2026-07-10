import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/site-config'

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: siteConfig.legalName,
        short_name: siteConfig.name,
        description:
            "İstanbul merkezli 360° reklam ajansı — web yazılım, tasarım, sosyal medya ve film prodüksiyonu.",
        start_url: '/',
        display: 'standalone',
        background_color: '#fafaf7',
        theme_color: '#ffe800',
        icons: [{ src: '/icon', sizes: '256x256', type: 'image/png' }],
    }
}
