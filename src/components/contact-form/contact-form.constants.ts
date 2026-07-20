import type { Locale } from '@/i18n/routing'

export const inputClass =
    'w-full rounded-[10px] border border-[#ddd] bg-white p-[14px] text-[15px] text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-brand focus:ring-[3px] focus:ring-brand/10'

export const serviceOptions: Record<Locale, string>[] = [
    { en: '360° Digital Marketing', tr: '360° Dijital Pazarlama' },
    { en: 'Social Media Management', tr: 'Sosyal Medya Yönetimi' },
    { en: 'Content & SEO', tr: 'İçerik ve SEO' },
    { en: 'Web Design & Development', tr: 'Web Tasarım & Yazılım' },
    { en: 'Graphic Design', tr: 'Grafik Tasarım' },
    { en: 'Promotional Film', tr: 'Tanıtım & Reklam Filmi' },
    { en: 'Advertising Photography', tr: 'Reklam Fotoğrafçılığı' },
    { en: 'PR & Events', tr: 'PR & Organizasyon' },
]
