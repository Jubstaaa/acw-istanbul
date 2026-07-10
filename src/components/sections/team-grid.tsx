import Image from 'next/image'
import type { Locale } from '@/i18n/routing'
import { pick } from '@/lib/content'
import teamData from '@/content/team.json'
import { Reveal } from '@/components/ui/reveal'

interface TeamMember {
    name: string
    role: { tr: string; en: string }
    code: string
    bio: { tr: string; en: string }
    photo: string | null
}

const team = teamData as TeamMember[]

export function TeamGrid({ locale }: { locale: Locale }) {
    return (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {team.map((m, i) => (
                <Reveal key={`${m.name}-${i}`} delay={(i % 3) * 0.05} y={16}>
                    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-900/10 bg-white transition-all hover:border-ink-900/25 hover:shadow-xl hover:shadow-ink-900/5">
                        <div className="relative aspect-[4/5] overflow-hidden bg-ink-100">
                            {m.photo ? (
                                <Image
                                    src={m.photo}
                                    alt={m.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            ) : (
                                <div className="grid h-full place-items-center font-display text-4xl font-bold text-ink-300">
                                    {m.name.charAt(0)}
                                </div>
                            )}
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/90 to-transparent p-5 pt-16">
                                <div className="text-lg font-bold text-white">{m.name}</div>
                                <div className="text-brand text-sm font-medium">{pick(m.role, locale)}</div>
                            </div>
                        </div>
                        <div className="flex flex-1 flex-col p-5">
                            {m.code && (
                                <div className="text-ink-400 mb-2 text-xs font-semibold tracking-wider uppercase">
                                    {locale === 'en' ? 'Codename' : 'Kod adı'}: {m.code}
                                </div>
                            )}
                            <p className="text-ink-600 text-sm leading-relaxed">
                                {pick(m.bio, locale)}
                            </p>
                        </div>
                    </article>
                </Reveal>
            ))}
        </div>
    )
}
