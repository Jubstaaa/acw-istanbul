import { ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { siteConfig } from '@/lib/site-config'
import { Button } from '@/components/ui/button'

export function CTA() {
    const t = useTranslations('home')
    const tn = useTranslations('nav')

    return (
        <section className="container-x py-20 md:py-28">
            <div className="bg-brand relative overflow-hidden rounded-2xl px-8 py-16 md:px-16 md:py-20">
                <div className="bg-ink-900/10 pointer-events-none absolute -right-10 -bottom-20 size-72 rounded-full blur-3xl" />
                <div className="relative max-w-2xl">
                    <h2 className="display-title font-display text-ink-900">{t('ctaTitle')}</h2>
                    <p className="text-ink-900/70 mt-5 text-lg">{t('ctaText')}</p>
                    <div className="mt-9 flex flex-wrap items-center gap-4">
                        <Link href="/iletisim">
                            <Button size="lg" variant="ink" className="group">
                                {tn('getQuote')}
                                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                            </Button>
                        </Link>
                        <a
                            href={`tel:${siteConfig.contact.phones[0].replace(/\s/g, '')}`}
                            className="text-ink-900 decoration-ink-900/30 hover:decoration-ink-900 font-semibold underline underline-offset-4"
                        >
                            {siteConfig.contact.phones[0]}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
