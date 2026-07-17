import Image from 'next/image'
import type { Locale } from '@/i18n/routing'
import { pick } from '@/lib/content'
import { findNav, mainNav } from '@/lib/site-config'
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

interface TeamGridProps {
    locale: Locale
    title?: string
    subtitle?: string
}

export function TeamGrid({ locale, title, subtitle }: TeamGridProps) {
    const heading = title ?? findNav(mainNav, '/ekip').label[locale]
    const codeLabel = locale === 'en' ? 'Codename' : 'Kod Adı'

    return (
        <section id="ekip" className="bg-ink-900 py-16 text-white md:py-20">
            <div className="container-x">
                <h2 className="divider-line w-full pb-3 text-[24px] leading-[30px] text-brand uppercase md:text-[32px]">
                    {heading}
                </h2>
                {subtitle && <p className="mt-4 max-w-xl text-[13px] leading-6 text-muted md:text-base">{subtitle}</p>}
                <ul className="mt-10 grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 lg:gap-y-12">
                    {team.map((m, i) => (
                        <Reveal key={`${m.name}-${i}`} delay={(i % 4) * 0.05} y={16}>
                            <li>
                                <div className="relative mx-auto aspect-[190/240] w-3/4 overflow-hidden rounded-[15px] bg-white/5">
                                    {m.photo ? (
                                        <Image
                                            src={m.photo}
                                            alt={m.name}
                                            fill
                                            sizes="(max-width: 768px) 40vw, 20vw"
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="grid h-full place-items-center font-display text-3xl font-bold text-white/20">
                                            {m.name.charAt(0)}
                                        </div>
                                    )}
                                </div>
                                <h3 className="mt-4 text-base">
                                    <strong className="block font-normal text-brand">{pick(m.role, locale)}</strong>
                                    <span className="block text-white">{m.name}</span>
                                </h3>
                                <p className="mt-2 text-[13px] leading-relaxed text-white/80">
                                    {m.code && (
                                        <strong className="block font-bold text-brand">
                                            {codeLabel}: {m.code}
                                        </strong>
                                    )}
                                    {pick(m.bio, locale)}
                                </p>
                            </li>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>
    )
}
