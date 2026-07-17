import type { ReactNode } from 'react'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { Reveal } from '@/components/ui/reveal'
import { cn } from '@/lib/utils'

interface SubpagePanelProps {
    children: ReactNode
    heading?: ReactNode
    headingClassName?: string
    beforeCard?: ReactNode
    after?: ReactNode
}

// Shared "acw-subpage / acw-content-wrapper / acw-glass-card" look used by the
// live site's redesigned standalone pages (hakkimizda, referanslar,
// gizlilik-politikasi, and the [service] detail pages): a full-bleed dark
// panel over bg-neler-yapiyoruz.jpg, a centered ACW logo, and a blurred glass
// card holding body content. `heading` renders a yellow-bar title as the
// card's first block (hakkimizda/referanslar). `beforeCard` renders between
// the logo and the glass card instead — the [service] pages' own yellow-bar
// title sits there, outside the card. `after` renders below the card but
// still inside the panel (e.g. referanslar's logo grid).
export function SubpagePanel({ children, heading, headingClassName, beforeCard, after }: SubpagePanelProps) {
    return (
        <section className="panel bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] bg-black py-16 text-white md:py-24">
            <div className="bg-ink-950/80 pointer-events-none absolute inset-0" />
            <div className="container-x relative">
                <Reveal className="mb-10 flex justify-center md:mb-14">
                    <Link href="/" className="flex items-center gap-3">
                        <Image
                            src="/assets/images/logo-transparent.png"
                            alt="ACW İstanbul"
                            width={160}
                            height={48}
                            className="h-9 w-auto md:h-12"
                        />
                        <Image
                            src="/assets/images/logo-seperaator.png"
                            alt=""
                            width={40}
                            height={48}
                            className="h-9 w-auto md:h-12"
                        />
                    </Link>
                </Reveal>

                {beforeCard}

                <Reveal
                    delay={0.08}
                    className="rounded-2xl border border-white/10 bg-ink-900/80 p-6 shadow-[0_40px_100px_rgba(0,0,0,0.5)] backdrop-blur-xl md:rounded-[35px] md:p-[60px]"
                >
                    {heading && (
                        <div className="mb-8 flex items-center gap-4 md:mb-10">
                            <span className="bg-brand h-10 w-1.5 shrink-0 rounded-full md:h-14" />
                            <h2
                                className={cn(
                                    'text-brand font-display text-2xl font-black uppercase md:text-[40px] md:leading-[48px]',
                                    headingClassName
                                )}
                            >
                                {heading}
                            </h2>
                        </div>
                    )}
                    {children}
                </Reveal>

                {after}
            </div>
        </section>
    )
}
