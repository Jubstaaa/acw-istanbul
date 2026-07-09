import { ArrowUpRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { services } from '@/lib/site-config'
import { ServiceIcon } from '@/components/ui/service-icon'
import { Reveal } from '@/components/ui/reveal'

export function ServicesGrid({ locale }: { locale: Locale }) {
    return (
        <div className="grid gap-px overflow-hidden rounded-2xl border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
                <Reveal key={s.slug} delay={(i % 3) * 0.06} y={16}>
                    <Link
                        href={`/${s.slug}`}
                        className="group flex h-full items-center justify-between gap-4 bg-paper p-7 transition-colors hover:bg-white"
                    >
                        <div className="flex items-center gap-4">
                            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-ink-900 text-brand transition-colors group-hover:bg-brand group-hover:text-ink-900">
                                <ServiceIcon name={s.icon} />
                            </span>
                            <h3 className="text-lg font-bold text-ink-900">{s.title[locale]}</h3>
                        </div>
                        <ArrowUpRight className="size-5 shrink-0 text-ink-400 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-900" />
                    </Link>
                </Reveal>
            ))}
        </div>
    )
}
