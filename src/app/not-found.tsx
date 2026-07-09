import Link from 'next/link'

export default function GlobalNotFound() {
    return (
        <html lang="tr">
            <body
                style={{
                    display: 'flex',
                    minHeight: '100dvh',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'system-ui, sans-serif',
                    background: '#0a0d0f',
                    color: '#fff',
                    gap: '1rem',
                }}
            >
                <div style={{ fontSize: '5rem', fontWeight: 700, color: '#ffe800' }}>404</div>
                <p>Sayfa bulunamadı.</p>
                <Link href="/" style={{ color: '#ffe800' }}>
                    Anasayfaya Dön
                </Link>
            </body>
        </html>
    )
}
