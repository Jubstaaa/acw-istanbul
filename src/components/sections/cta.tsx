import { ArrowRight, Phone } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { siteConfig } from '@/lib/site-config'

export function CTA({ locale }: { locale: Locale }) {
    const callUs = locale === 'en' ? 'Call Us' : 'Bizi Arayınız'
    const quote = locale === 'en' ? 'Get a Quote' : 'Hemen Teklif Al'

    return (
        <section className="container-x pt-0 pb-20 md:pb-28">
            <div className="bg-brand relative overflow-hidden rounded-2xl px-8 py-14 md:px-16 md:py-16">
                <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                    <div>
                        <h2 className="display-title font-display text-ink-900 font-bold">
                            “{callUs}”
                        </h2>
                        <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2">
                            {siteConfig.contact.phones.map(p => (
                                <a
                                    key={p}
                                    className="text-ink-900 flex items-center gap-2 text-lg font-semibold"
                                    href={`tel:${p.replace(/\s/g, '')}`}>
                                    <Phone className="size-4" />
                                    {p}
                                </a>
                            ))}
                        </div>
                    </div>
                    <Link className="shrink-0" href="/iletisim">
                        <Button className="group" size="lg" variant="ink">
                            {quote}
                            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    )
}
