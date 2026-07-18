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
            <div className={cn(cards ? 'container-x' : 'mx-auto max-w-[1000px] px-4 md:px-0')}>
                {cards ? (
                    <h2 className="divider-line w-full pb-3 text-[24px] leading-[30px] text-brand uppercase md:text-[32px]">
                        {heading}
                    </h2>
                ) : (
                    // Legacy homepage #ekip — yellow heading centered inside the
                    // full-width hr-yellow underline, white centered subtitle.
                    <h2 className="divider-line w-full pb-3">
                        <span className="mx-auto table text-[24px] leading-[30px] text-brand uppercase md:text-[32px]">
                            {heading}
                        </span>
                    </h2>
                )}
                {subtitle && (
                    <p
                        className={cn(
                            'mt-4 text-[13px] leading-6 md:text-base',
                            cards ? 'text-muted max-w-xl' : 'mx-auto max-w-[550px] text-center text-white'
                        )}
                    >
                        {subtitle}
                    </p>
                )}
                <ul
                    className={cn(
                        'mt-10 grid',
                        cards
                            ? 'grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'
                            : 'grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-[35px] lg:grid-cols-4 lg:gap-y-5'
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
                                {/* Legacy photos keep their natural portrait ratio (526x663)
                                    with 15px rounding on the homepage grid. */}
                                <div
                                    className={cn(
                                        'relative w-full overflow-hidden bg-white/5',
                                        cards ? 'aspect-square' : 'aspect-[526/663] rounded-[15px]'
                                    )}
                                >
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
                                        <h3 className="mt-4 min-h-[48px] text-base leading-[26px]">
                                            <strong className="text-brand block font-bold">
                                                {pick(m.role, locale)}
                                            </strong>
                                            <span className="block text-white">{m.name}</span>
                                        </h3>
                                        <p className="mt-3 text-base leading-[26px] text-white">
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
