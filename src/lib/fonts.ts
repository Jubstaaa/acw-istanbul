import { Raleway } from 'next/font/google'

export const fontSans = Raleway({
    display: 'swap',
    subsets: ['latin', 'latin-ext'],
    variable: '--font-sans',
    weight: ['400', '700'],
})
