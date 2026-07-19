import type { ReactNode } from 'react'

import Image from 'next/image'

import { Reveal } from '@/components/ui/reveal'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

interface SubpagePanelProps {
    after?: ReactNode
    beforeCard?: ReactNode
    children: ReactNode
    heading?: ReactNode
    headingClassName?: string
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
export function SubpagePanel({
    after,
    beforeCard,
    children,
    heading,
    headingClassName,
}: SubpagePanelProps) {
    return (
        // Legacy .acw-content-wrapper — fixed-attachment background photo with
        // a dark rgba(13,16,18,.8) wash and 120px vertical padding.
        <section className="panel bg-black bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] bg-fixed bg-center py-16 text-white md:py-[100px]">
            <div className="pointer-events-none absolute inset-0 bg-[rgba(13,16,18,0.8)]" />
            <div className="container-x relative">
                <Reveal className="mb-10 flex justify-center md:mb-14">
                    <Link className="flex items-center gap-4" href="/">
                        <Image
                            alt="ACW İstanbul"
                            className="h-9 w-auto md:h-[56px]"
                            height={56}
                            src="/assets/images/logo-transparent.png"
                            width={168}
                        />
                        <Image
                            alt=""
                            className="h-9 w-auto md:h-[50px]"
                            height={119}
                            src="/assets/images/logo-seperaator.png"
                            width={106}
                        />
                    </Link>
                </Reveal>

                {beforeCard}

                <Reveal
                    className="rounded-2xl border border-white/10 bg-[rgba(20,24,28,0.7)] p-6 shadow-[0_40px_100px_rgba(0,0,0,0.5)] backdrop-blur-[20px] backdrop-saturate-[1.8] md:rounded-[30px] md:p-[60px]"
                    delay={0.08}>
                    {heading && (
                        // Legacy title box — 12x60px yellow bar, 20px gap, 30px below,
                        // clamp(28px,4vw,50px) 900-weight title.
                        <div className="mb-[30px] flex items-center gap-5">
                            <span className="bg-brand h-10 w-2 shrink-0 rounded-[10px]" />
                            <h2
                                className={cn(
                                    'text-brand font-display text-2xl font-black uppercase md:text-[clamp(28px,4vw,45px)] md:leading-[1.15]',
                                    headingClassName
                                )}>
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
