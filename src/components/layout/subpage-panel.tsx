import type { ReactNode } from 'react'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { Reveal } from '@/components/ui/reveal'

interface SubpagePanelProps {
    heading: ReactNode
    children: ReactNode
    after?: ReactNode
}

// Shared "acw-subpage / acw-content-wrapper / acw-glass-card" look used by the
// live site's redesigned standalone pages (hakkimizda, referanslar,
// gizlilik-politikasi): a full-bleed dark panel over bg-neler-yapiyoruz.jpg,
// a centered ACW logo, and a blurred glass card holding a yellow-bar heading
// plus body content. `after` renders below the card but still inside the
// panel (e.g. referanslar's logo grid, which sits outside the glass card).
export function SubpagePanel({ heading, children, after }: SubpagePanelProps) {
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

                <Reveal
                    delay={0.08}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl backdrop-blur-xl md:rounded-[30px] md:p-12"
                >
                    <div className="mb-8 flex items-center gap-4 md:mb-10">
                        <span className="bg-brand h-10 w-1.5 shrink-0 rounded-full md:h-14" />
                        <h2 className="text-brand font-display text-2xl font-extrabold uppercase md:text-4xl">
                            {heading}
                        </h2>
                    </div>
                    {children}
                </Reveal>

                {after}
            </div>
        </section>
    )
}
