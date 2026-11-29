import { faMinus, faPlus } from '@fortawesome/free-solid-svg-icons'
import { useLocale, useTranslations } from 'next-intl'

import type { Locale } from '@/i18n/routing'

import { FaIcon } from '@/components/ui/fa-icon'
import { PanelBrand } from '@/components/ui/panel-brand'
import { Reveal } from '@/components/ui/reveal'
import { findNav, moreNav } from '@/content/site-config'
import { cn } from '@/lib/utils'

interface FaqAccordionProps {
    items: FaqItem[]
    variant?: 'light' | 'panel' | 'standalone'
}

interface FaqItem {
    a: string
    q: string
}

const summaryReset =
    'cursor-pointer list-none [&::-webkit-details-marker]:hidden'

export function FaqAccordion({ items, variant = 'light' }: FaqAccordionProps) {
    const locale = useLocale() as Locale
    const t = useTranslations('faq')
    const dark = variant === 'panel'

    if (variant === 'standalone') {
        return (
            <section className="panel bg-black bg-[url('https://acw.fra1.cdn.digitaloceanspaces.com/static/assets/images/bg-neler-yapiyoruz.webp')] bg-fixed bg-center py-16 text-white md:py-[80px]">
                <div className="bg-ink-950/85 pointer-events-none absolute inset-0" />
                <div className="relative mx-auto w-full max-w-[1320px] px-4 md:px-3">
                    <Reveal className="border-brand mb-10 border-l-4 pl-5 md:mb-[50px] md:border-l-[10px] md:pl-[25px]">
                        <h2 className="text-brand font-display text-2xl font-black tracking-[-1px] uppercase md:text-[55px] md:leading-[1.1]">
                            {
                                findNav(moreNav, '/sikca-sorulan-sorular')
                                    .label[locale]
                            }
                        </h2>
                        <p className="mt-2.5 text-base leading-6 text-white/70">
                            {t('intro')}
                        </p>
                    </Reveal>

                    <div className="flex flex-col gap-4">
                        {items.map((item, i) => (
                            <StandaloneItem index={i} item={item} key={i} />
                        ))}
                    </div>
                </div>
            </section>
        )
    }

    const list = dark ? (
        <div className="text-muted">
            {items.map((item, i) => (
                <PanelItem item={item} key={i} />
            ))}
        </div>
    ) : (
        <div className="divide-ink-900/10 border-ink-900/10 divide-y border-y">
            {items.map((item, i) => (
                <LightItem item={item} key={i} />
            ))}
        </div>
    )

    if (!dark) return list

    const title = findNav(moreNav, '/sikca-sorulan-sorular').label[locale]

    return (
        <section
            className="relative bg-black bg-[url('https://acw.fra1.cdn.digitaloceanspaces.com/static/assets/images/bg-neler-yapiyoruz.webp')] bg-cover bg-fixed bg-left bg-no-repeat py-16 text-white md:py-24"
            id="sss">
            <PanelBrand />
            <div className="relative z-10 w-auto max-w-[calc(100vw-2rem)] px-4 pt-[100px] md:ml-[clamp(1rem,10.5vw,150px)] md:w-[min(950px,calc(100vw-7rem))] md:max-w-none md:px-0">
                <Reveal>
                    <h2 className="divider-line text-brand w-full pb-0 text-[24px] leading-[30px] uppercase md:pl-[100px] md:text-[32px]">
                        {title}
                    </h2>
                    <p className="mt-4 text-[15px] leading-[24px] text-white md:pl-[100px] md:text-[23px]">
                        {t('subtitle')}
                    </p>
                </Reveal>

                <div className="mt-8 md:pl-[100px]">{list}</div>
            </div>
        </section>
    )
}

function LightItem({ item }: { item: FaqItem }) {
    return (
        <details className="group" name="faq">
            <summary
                className={cn(
                    summaryReset,
                    'flex w-full items-center justify-between gap-6 py-6 text-left transition-colors'
                )}>
                <span className="text-ink-900 text-lg font-semibold">
                    {item.q}
                </span>
                <span className="border-ink-900/15 group-open:border-brand group-open:bg-brand group-open:text-brand-foreground grid size-8 shrink-0 place-items-center rounded-full border transition-colors group-open:rotate-45">
                    <FaIcon className="size-4" icon={faPlus} />
                </span>
            </summary>
            <p className="text-ink-600 pr-14 pb-6 text-sm leading-relaxed">
                {item.a}
            </p>
        </details>
    )
}

function PanelItem({ item }: { item: FaqItem }) {
    return (
        <details className="group border-b border-[#e5e5e5]/60" name="faq">
            <summary
                className={cn(
                    summaryReset,
                    'hover:text-brand text-muted group-open:text-brand relative block w-full py-[1em] pr-10 text-left text-[1.15rem] font-normal transition-colors'
                )}>
                {item.q}
                <span className="group-hover:border-brand group-open:border-brand group-open:text-brand absolute top-[18px] right-0 grid size-5 place-items-center rounded-full border border-current transition-colors">
                    <span className="relative block size-[10px]">
                        <span className="absolute top-1/2 left-0 h-[2px] w-full -translate-y-1/2 bg-current" />
                        <span className="absolute top-0 left-1/2 h-full w-[2px] -translate-x-1/2 bg-current transition-transform duration-200 group-open:scale-y-0" />
                    </span>
                </span>
            </summary>
            <p className="pb-[2em] text-base font-light text-white">{item.a}</p>
        </details>
    )
}

function StandaloneItem({ index, item }: { index: number; item: FaqItem }) {
    return (
        <Reveal delay={(index % 6) * 0.04} y={12}>
            <details
                className="group hover:border-brand/40 open:border-brand rounded-[20px] border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-colors duration-300 open:bg-white/[0.07] open:shadow-2xl hover:bg-white/5"
                name="faq">
                <summary
                    className={cn(
                        summaryReset,
                        'flex w-full items-center justify-between gap-5 px-6 py-6 text-left md:px-8'
                    )}>
                    <span className="group-open:text-brand text-base font-bold text-white transition-colors md:text-lg">
                        {item.q}
                    </span>
                    <span className="text-brand shrink-0">
                        <FaIcon
                            className="size-5 group-open:hidden"
                            icon={faPlus}
                        />
                        <FaIcon
                            className="hidden size-5 group-open:block"
                            icon={faMinus}
                        />
                    </span>
                </summary>
                <p className="px-6 pb-6 text-[15px] leading-relaxed text-white/80 md:px-8 md:text-base">
                    {item.a}
                </p>
            </details>
        </Reveal>
    )
}
