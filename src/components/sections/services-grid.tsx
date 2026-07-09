import { ArrowUpRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { services } from '@/lib/site-config'
import { ServiceIcon } from '@/components/ui/service-icon'
import { Reveal } from '@/components/ui/reveal'

export function ServicesGrid({ locale }: { locale: Locale }) {
    return (
        <div className="border-ink-900/10 bg-ink-900/10 grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
                <Reveal key={s.slug} delay={(i % 3) * 0.06} y={16}>
                    <Link
                        href={`/${s.slug}`}
                        className="group bg-paper flex h-full flex-col p-7 transition-colors hover:bg-white"
                    >
                        <div className="flex items-center justify-between">
                            <span className="bg-ink-900 text-brand group-hover:bg-brand group-hover:text-ink-900 grid size-12 place-items-center rounded-xl transition-colors">
                                <ServiceIcon name={s.icon} />
                            </span>
                            <ArrowUpRight className="text-ink-400 group-hover:text-ink-900 size-5 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                        <h3 className="text-ink-900 mt-6 text-xl font-bold">{s.title[locale]}</h3>
                        <p className="text-ink-600 mt-3 text-sm leading-relaxed">
                            {s.tagline[locale]}
                        </p>
                    </Link>
                </Reveal>
            ))}
        </div>
    )
}
