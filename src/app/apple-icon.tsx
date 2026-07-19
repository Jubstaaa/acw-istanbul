import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { ImageResponse } from 'next/og'

export const size = { height: 180, width: 180 }
export const contentType = 'image/png'

export default async function AppleIcon() {
    const logo = await readFile(
        join(process.cwd(), 'public/media/images/logo.png')
    )
    const src = `data:image/png;base64,${logo.toString('base64')}`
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
