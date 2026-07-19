import Image from 'next/image'

import { getLocale } from 'next-intl/server'

import { Reveal } from '@/components/ui/reveal'
import teamData from '@/content/team.json'
import type { Locale } from '@/i18n/routing'
import { pick } from '@/lib/content'
import { findNav, mainNav } from '@/lib/site-config'
import { cn } from '@/lib/utils'

interface TeamMember {
    bio: { en: string; tr: string }
    code: string
    name: string
    photo: string | null
    role: { en: string; tr: string }
}

const team = teamData as TeamMember[]

interface TeamGridProps {
    subtitle?: string
    title?: string
    variant?: 'grid' | 'cards'
}

export async function TeamGrid({
    subtitle,
    title,
    variant = 'grid',
}: TeamGridProps) {
    const locale = (await getLocale()) as Locale
    const heading = title ?? findNav(mainNav, '/ekip').label[locale]
    const codeLabel = locale === 'en' ? 'Codename' : 'Kod Adı'
    const cards = variant === 'cards'

    return (
        <section
            id="ekip"
            className={cn(
                'text-white',
                cards
                    ? "relative bg-[#0d1012] bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] bg-cover bg-fixed bg-center py-16 md:pt-[80px] md:pb-[120px]"
                    : 'bg-ink-900 py-16 md:py-20'
            )}>
            {cards && (
                <div className="pointer-events-none absolute inset-0 bg-[rgba(13,16,18,0.85)]" />
            )}
            <div
                className={cn(
                    'relative',
                    cards ? 'container' : 'mx-auto max-w-[1000px] px-4 md:px-0'
                )}>
                {cards ? (
                    <h2 className="divider-line w-full pb-3 text-center">
                        <span className="text-brand mx-auto table text-[28px] leading-[1.2] font-black uppercase md:text-[32px]">
                            {heading}
                        </span>
                    </h2>
                ) : (
                    <h2 className="divider-line w-full pb-3">
                        <span className="text-brand mx-auto table text-[24px] leading-[30px] uppercase md:text-[32px]">
                            {heading}
                        </span>
                    </h2>
                )}
                {subtitle && (
                    <p
                        className={cn(
                            cards
                                ? 'mt-4 text-center text-lg font-light text-white md:text-[20px]'
                                : 'mx-auto mt-[25px] max-w-[550px] text-center text-[13px] leading-6 text-white md:text-base'
                        )}>
                        {subtitle}
                    </p>
                )}
                <ul
                    className={cn(
                        'mt-10 grid',
                        cards
                            ? 'grid-cols-1 gap-[30px] sm:grid-cols-2 md:mt-16 lg:grid-cols-3'
                            : 'grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-[35px] lg:grid-cols-4 lg:gap-y-5'
                    )}>
                    {team.map((m, i) => (
                        <Reveal
                            key={`${m.name}-${i}`}
                            delay={(i % (cards ? 3 : 4)) * 0.05}
                            y={16}>
                            <li
                                className={cn(
                                    cards &&
                                        'group hover:border-brand h-full rounded-[20px] border border-white/10 bg-white/[0.03] p-[25px] text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-2.5 hover:bg-white/[0.08]'
                                )}>
                                <div className="relative aspect-[526/663] w-full overflow-hidden rounded-[15px] bg-white/5">
                                    {m.photo ? (
                                        <Image
                                            fill
                                            alt={m.name}
                                            sizes="(max-width: 768px) 40vw, 20vw"
                                            src={m.photo}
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
                                        <div className="flex min-h-[100px] flex-col justify-center">
                                            <h3 className="mt-5 text-xl font-extrabold text-white md:text-2xl">
                                                {m.name}
                                            </h3>
                                            <span className="text-brand mt-1 block text-sm font-bold uppercase">
                                                {pick(m.role, locale)}
                                            </span>
                                        </div>
                                        {m.code && (
                                            <p className="text-brand mt-5 border-t border-white/10 pt-5 text-[18px] font-bold">
                                                {m.code === 'Falan Yok'
                                                    ? `${codeLabel} ${m.code}`
                                                    : `${codeLabel}: ${m.code}`}
                                            </p>
                                        )}
                                        <p className="mt-[15px] text-sm leading-[1.6] font-light text-white/80">
                                            {pick(m.bio, locale)}
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <h3 className="mt-4 min-h-[48px] text-base leading-[26px]">
                                            <strong className="text-brand block font-bold">
                                                {pick(m.role, locale)}
                                            </strong>
                                            <span className="block text-white">
                                                {m.name}
                                            </span>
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
