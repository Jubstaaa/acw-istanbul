import Link from 'next/link'

export default function GlobalNotFound() {
    return (
        <html lang="tr">
            <body
                style={{
                    alignItems: 'center',
                    background: '#0a0d0f',
                    color: '#fff',
                    display: 'flex',
                    flexDirection: 'column',
                    fontFamily: 'system-ui, sans-serif',
                    gap: '1rem',
                    justifyContent: 'center',
                    minHeight: '100dvh',
                }}>
                <div
                    style={{
                        color: '#ffe800',
                        fontSize: '5rem',
                        fontWeight: 700,
                    }}>
                    404
                </div>
                <p>Sayfa bulunamadı.</p>
                <Link href="/" style={{ color: '#ffe800' }}>
                    Anasayfaya Dön
                </Link>
            </body>
        </html>
    )
}
