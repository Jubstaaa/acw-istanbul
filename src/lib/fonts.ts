import { Raleway, Saira_Condensed } from 'next/font/google'

export const fontSans = Raleway({
    subsets: ['latin', 'latin-ext'],
    weight: ['400', '700'],
    variable: '--font-sans',
    display: 'swap',
})

export const fontDisplay = Saira_Condensed({
    subsets: ['latin', 'latin-ext'],
    weight: ['300', '400', '700'],
    variable: '--font-display',
    display: 'swap',
})
