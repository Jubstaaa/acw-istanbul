import { Space_Grotesk, Inter } from 'next/font/google'

export const fontDisplay = Space_Grotesk({
    subsets: ['latin', 'latin-ext'],
    weight: ['500', '600', '700'],
    variable: '--font-display',
    display: 'swap',
})

export const fontSans = Inter({
    subsets: ['latin', 'latin-ext'],
    variable: '--font-sans',
    display: 'swap',
})
