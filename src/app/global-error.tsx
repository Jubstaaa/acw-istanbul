'use client'

import { useEffect } from 'react'

import Link from 'next/link'

// Replaces the root layout, so it carries its own document, styles and copy:
// neither the stylesheet nor the translations are loaded at this point. Same
// look as the global not-found page.
export default function GlobalError({
    error,
    retry,
}: {
    error: unknown
    retry: () => void
}) {
    // Server errors are logged by onRequestError; this catches client ones.
    useEffect(() => {
        console.error(error)
    }, [error])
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
                <title>Bir hata oluştu — ACW İstanbul</title>
                <h1 style={{ fontSize: '1.5rem', margin: 0 }}>
                    Bir hata oluştu.
                </h1>
                <button
                    type="button"
                    style={{
                        background: '#ffe800',
                        border: 0,
                        borderRadius: '9999px',
                        color: '#0a0d0f',
                        cursor: 'pointer',
                        font: 'inherit',
                        fontWeight: 600,
                        padding: '0.75rem 1.5rem',
                    }}
                    onClick={retry}>
                    Tekrar Dene
                </button>
                <Link href="/" style={{ color: '#ffe800' }}>
                    Anasayfaya Dön
                </Link>
            </body>
        </html>
    )
}
