import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const size = { width: 256, height: 256 }
export const contentType = 'image/png'

export default async function Icon() {
    const logo = await readFile(join(process.cwd(), 'public/media/images/logo.png'))
    const src = `data:image/png;base64,${logo.toString('base64')}`
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#ffe800',
                }}
            >
                <img src={src} alt="ACW" width={200} height={66} />
            </div>
        ),
        { ...size },
    )
}
