'use client'

import { reportRenderError } from '@jubstaa/glitchtip/next'
import Link from 'next/link'
import { useEffect } from 'react'

export default function GlobalError({
    error,
    retry,
}: {
    error: unknown
    retry: () => void
}) {
    useEffect(() => {
        console.error(error)
        reportRenderError(error)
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
                    onClick={retry}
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
                    type="button">
                    Tekrar Dene
                </button>
                <Link href="/" style={{ color: '#ffe800' }}>
                    Anasayfaya Dön
                </Link>
            </body>
        </html>
    )
}
