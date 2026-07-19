import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { ImageResponse } from 'next/og'

export const alt = 'ACW İstanbul Reklam Ajansı'
export const size = { height: 630, width: 1200 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
    const logo = await readFile(
        join(process.cwd(), 'public/media/images/logo.png')
    )
    const logoSrc = `data:image/png;base64,${logo.toString('base64')}`

    return new ImageResponse(
        <div
            style={{
                alignItems: 'center',
                background: '#ffe800',
                display: 'flex',
                flexDirection: 'column',
                fontFamily: 'sans-serif',
                gap: 48,
                height: '100%',
                justifyContent: 'center',
                width: '100%',
            }}>
            <img alt="ACW" height={159} src={logoSrc} width={480} />
            <div
                style={{
                    color: '#101417',
                    fontSize: 44,
                    fontWeight: 700,
                    letterSpacing: -1,
                }}>
                Creative Workshop · İstanbul
            </div>
        </div>,
        { ...size }
    )
}
