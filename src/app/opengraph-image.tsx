import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const alt = 'ACW İstanbul Reklam Ajansı'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
    const logo = await readFile(join(process.cwd(), 'public/media/images/logo.png'))
    const logoSrc = `data:image/png;base64,${logo.toString('base64')}`

    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 48,
                    background: '#ffe800',
                    fontFamily: 'sans-serif',
                }}
            >
                <img src={logoSrc} alt="ACW" width={480} height={159} />
                <div
                    style={{
                        fontSize: 44,
                        fontWeight: 700,
                        color: '#101417',
                        letterSpacing: -1,
                    }}
                >
                    Creative Workshop · İstanbul
                </div>
            </div>
        ),
        { ...size },
    )
}
