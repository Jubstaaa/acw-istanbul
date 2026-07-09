import { Quote } from 'lucide-react'
import { useTranslations } from 'next-intl'
import type { Locale } from '@/i18n/routing'
import { content, pick } from '@/lib/content'
import { Reveal } from '@/components/ui/reveal'

export function Philosophy({ locale }: { locale: Locale }) {
    const t = useTranslations('home')
    const quote = pick(content.home.philosophyQuote, locale)

    return (
        <section className="bg-ink-950 py-24 text-white md:py-32">
            <div className="container-x">
                <Reveal className="mx-auto max-w-4xl text-center">
                    <div className="text-brand mb-6 inline-flex items-center gap-2 text-sm font-semibold tracking-[0.18em] uppercase">
                        <span className="bg-brand h-px w-8" />
                        {t('philosophyKicker')}
                        <span className="bg-brand h-px w-8" />
                    </div>
                    <Quote className="text-brand mx-auto size-10" />
                    <blockquote className="font-display mt-6 text-3xl leading-tight font-bold text-white md:text-[2.75rem] md:leading-[1.1]">
                        “{quote}”
                    </blockquote>
                    <div className="text-ink-400 mt-8 text-sm font-semibold tracking-widest uppercase">
                        {content.home.philosophyAuthor}
                    </div>
                </Reveal>
            </div>
        </section>
    )
}
