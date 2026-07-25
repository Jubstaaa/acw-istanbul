import { ImageResponse } from 'next/og'

import { fetchOgLogo, OG_LOGO_URL } from '@/lib/og-logo'

export const size = { height: 180, width: 180 }
export const contentType = 'image/png'

export default async function AppleIcon() {
    const src = await fetchOgLogo(OG_LOGO_URL)
    return new ImageResponse(
        <div
            style={{
                alignItems: 'center',
                background: '#ffe800',
                display: 'flex',
                height: '100%',
                justifyContent: 'center',
                width: '100%',
            }}>
            <img alt="ACW" height={46} src={src} width={140} />
        </div>,
        { ...size }
    )
}
