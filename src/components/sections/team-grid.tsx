import Image from 'next/image'
import type { Locale } from '@/i18n/routing'
import { pick } from '@/lib/content'
import { findNav, mainNav } from '@/lib/site-config'
import teamData from '@/content/team.json'
import { Reveal } from '@/components/ui/reveal'
import { cn } from '@/lib/utils'

interface TeamMember {
    name: string
    role: { tr: string; en: string }
    code: string
    bio: { tr: string; en: string }
    photo: string | null
}

const team = teamData as TeamMember[]

interface TeamGridProps {
    locale: Locale
    title?: string
    subtitle?: string
    // 'grid' = homepage's plain square 4-col grid; 'cards' = the /ekip page's
    // grayscale glass-card 3-col layout (matches the old site's two designs).
    variant?: 'grid' | 'cards'
}

export function TeamGrid({ locale, title, subtitle, variant = 'grid' }: TeamGridProps) {
    const heading = title ?? findNav(mainNav, '/ekip').label[locale]
    const codeLabel = locale === 'en' ? 'Codename' : 'Kod Adı'
    const cards = variant === 'cards'

    return (
        <section
            id="ekip"
            className={cn('py-16 text-white md:py-20', cards ? 'bg-ink-950 bg-dots' : 'bg-ink-900')}
        >
            <div className="container-x">
                <h2 className="divider-line w-full pb-3 text-[24px] leading-[30px] text-brand uppercase md:text-[32px]">
                    {heading}
                </h2>
                {subtitle && (
                    <p className="text-muted mt-4 max-w-xl text-[13px] leading-6 md:text-base">
                        {subtitle}
                    </p>
                )}
                <ul
                    className={cn(
                        'mt-10 grid',
                        cards
                            ? 'grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'
                            : 'grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 lg:gap-y-12'
                    )}
                >
                    {team.map((m, i) => (
                        <Reveal key={`${m.name}-${i}`} delay={(i % (cards ? 3 : 4)) * 0.05} y={16}>
                            <li
                                className={cn(
                                    cards &&
                                        'group hover:border-brand h-full rounded-[20px] border border-white/10 bg-white/[0.03] p-6 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-2.5 hover:bg-white/[0.08]'
                                )}
                            >
                                <div className="relative aspect-square w-full overflow-hidden bg-white/5">
                                    {m.photo ? (
                                        <Image
                                            src={m.photo}
                                            alt={m.name}
                                            fill
                                            sizes="(max-width: 768px) 40vw, 20vw"
                                            className={cn(
                                                'object-cover',
                                                cards &&
                                                    'grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0'
                                            )}
                                        />
                                    ) : (
                                        <div className="font-display grid h-full place-items-center text-3xl font-bold text-white/20">
                                            {m.name.charAt(0)}
                                        </div>
                                    )}
                                </div>

                                {cards ? (
                                    <>
                                        <h3 className="mt-5 text-xl font-extrabold text-white">{m.name}</h3>
                                        <span className="text-brand mt-1 block text-sm font-bold uppercase">
                                            {pick(m.role, locale)}
                                        </span>
                                        {m.code && (
                                            <p className="text-brand mt-3 border-t border-white/10 pt-3 text-[15px] font-bold">
                                                {codeLabel}: {m.code}
                                            </p>
                                        )}
                                        <p className="mt-2 text-[13px] leading-relaxed text-white/70">
                                            {pick(m.bio, locale)}
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <h3 className="mt-4 text-base">
                                            <strong className="text-brand block font-normal">
                                                {pick(m.role, locale)}
                                            </strong>
                                            <span className="block text-white">{m.name}</span>
                                        </h3>
                                        <p className="mt-2 text-[13px] leading-relaxed text-white/80">
                                            {m.code && (
                                                <strong className="text-brand block font-bold">
                                                    {codeLabel}: {m.code}
                                                </strong>
                                            )}
                                            {pick(m.bio, locale)}
                                        </p>
                                    </>
                                )}
                            </li>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>
    )
}
