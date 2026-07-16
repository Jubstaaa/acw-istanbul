import { Raleway } from 'next/font/google'

export const fontSans = Raleway({
    subsets: ['latin', 'latin-ext'],
    weight: ['400', '700'],
    variable: '--font-sans',
    display: 'swap',
})

export const fontDisplay = fontSans
