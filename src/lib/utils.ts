import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

const dateFormats = {
    en: new Intl.DateTimeFormat('en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }),
    tr: new Intl.DateTimeFormat('tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }),
}

export function formatDate(iso: string, locale = 'tr') {
    return dateFormats[locale === 'tr' ? 'tr' : 'en'].format(new Date(iso))
}
