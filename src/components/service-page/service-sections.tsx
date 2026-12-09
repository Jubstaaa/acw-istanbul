import { useTranslations } from 'next-intl'
import Image from 'next/image'

import { ScrollNav } from '@/components/scroll-nav'

import { QuoteMark } from './quote-mark'
import { type IconShape, IconShapes } from './service-icons'
import { iconUrl } from './service-media'

const ICON_NUMBERS = [1, 2, 3, 4, 5]

const WHY_GRID = {
    4: 'lg:grid-cols-4',
    5: 'lg:grid-cols-5',
}

export function ImportanceSection({
    compact,
    icons,
    namespace,
}: {
    compact: boolean
    icons: IconShape[][]
    namespace: string
}) {
    const t = useTranslations(namespace)

    return (
        <section className="text-gray-900">
            <ImportanceIntro namespace={namespace} />

            <div className="bg-white px-6 py-20 md:px-16">
                <div
                    className={
                        compact
                            ? 'mx-auto max-w-7xl'
                            : 'mx-auto max-w-7xl space-y-12'
                    }>
                    {!compact && (
                        <div className="text-center">
                            <h3 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
                                {t('importanceSection.sectionTopTitle')}
                            </h3>
                        </div>
                    )}

                    <div
                        className={
                            compact
                                ? 'relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0'
                                : 'relative grid grid-cols-1 items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0'
                        }>
                        {icons.map((icon, index) => (
                            <ImportanceCard
                                compact={compact}
                                icon={icon}
                                index={index}
                                isLast={index === icons.length - 1}
                                key={index}
                                namespace={namespace}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export function ProcessSection({
    compact,
    namespace,
}: {
    compact: boolean
    namespace: string
}) {
    const t = useTranslations(namespace)

    return (
        <div className="w-full overflow-hidden bg-[#141414] px-6 py-20 text-white md:px-16">
            <div className="mx-auto max-w-7xl space-y-16">
                <div
                    className={
                        compact ? 'text-center' : 'space-y-2 text-center'
                    }>
                    {!compact && (
                        <span className="text-sm font-semibold tracking-wide text-[#FFDE00] uppercase">
                            {t('process.sectionTopTitle')}
                        </span>
                    )}
                    <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">
                        {t('process.title')}
                    </h2>
                    {!compact && (
                        <p className="pt-1 text-xs leading-relaxed text-gray-400 md:text-sm">
                            {t('process.subtitle')}
                        </p>
                    )}
                </div>

                <div className="relative">
                    <div className="absolute top-[28px] right-[10%] left-[10%] z-0 hidden h-[2px] bg-[#fff] lg:block"></div>

                    <div className="relative z-10 grid grid-cols-1 gap-10 md:grid-cols-3 lg:grid-cols-5">
                        {ICON_NUMBERS.map(step => (
                            <div
                                className="flex flex-col items-center space-y-4 text-center"
                                key={step}>
                                <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#FFDE00] text-xl font-extrabold text-black shadow-lg">
                                    {step}
                                </div>
                                <div className="flex h-14 w-14 items-center justify-center text-white sm:h-[70px] sm:w-[70px]">
                                    <Image
                                        alt=""
                                        className="h-full w-full object-contain"
                                        height={70}
                                        sizes="70px"
                                        src={iconUrl(4, step)}
                                        width={70}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-xl font-bold">
                                        {t(`process.step${step}Title`)}
                                    </h3>
                                    <p className="max-w-[200px] text-xs leading-relaxed text-gray-300">
                                        {t(`process.step${step}Desc`)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export function ServicesSection({
    compact,
    namespace,
    roomy,
}: {
    compact: boolean
    namespace: string
    roomy: boolean
}) {
    const t = useTranslations(namespace)

    return (
        <section
            className={
                roomy
                    ? 'w-full bg-[#F2F4F5] px-6 py-20 font-sans text-gray-900 md:px-16'
                    : 'w-full bg-[#F2F4F5] px-6 py-18 font-sans text-gray-900 md:px-16'
            }>
            <div className="mx-auto max-w-[110rem] space-y-16">
                <div className="space-y-3 text-center">
                    <span
                        className={
                            compact
                                ? 'text-sm font-semibold tracking-wide text-gray-500 uppercase'
                                : 'bg-[#FFDE00] px-1.5 text-sm font-semibold tracking-wide text-gray-900 uppercase'
                        }>
                        {t('services.subtitle')}
                    </span>
                    <h2 className="text-3xl font-extrabold text-gray-900 md:text-5xl">
                        {t('services.title')}
                    </h2>
                    {!compact && (
                        <p className="pt-1 text-xs leading-relaxed text-gray-600 md:text-sm">
                            {t('services.description')}
                        </p>
                    )}
                </div>

                <div className="group relative">
                    <div
                        aria-label={t('services.title')}
                        className="flex scrollbar-none gap-6 overflow-x-auto scroll-smooth pb-6 2xl:grid 2xl:grid-cols-6 2xl:overflow-visible 2xl:pb-0"
                        id="services-scroll-container"
                        role="region"
                        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- WCAG 2.1.1: keyboard users must reach this scrollable region, which has no focusable children
                        tabIndex={0}>
                        {[5, 6, 7, 8, 9, 10].map((icon, index) => (
                            <div
                                className={
                                    compact
                                        ? 'flex w-[260px] shrink-0 flex-col items-center space-y-5 rounded-2xl bg-white p-8 text-center shadow-sm 2xl:w-auto'
                                        : 'flex w-[260px] shrink-0 flex-col items-center justify-between space-y-5 rounded-2xl bg-white p-8 text-center shadow-sm 2xl:w-auto'
                                }
                                key={icon}>
                                <div className="flex h-16 w-16 shrink-0 items-center justify-center text-gray-900 sm:h-[70px] sm:w-[70px]">
                                    <Image
                                        alt=""
                                        className="h-full w-full object-contain"
                                        height={70}
                                        sizes="70px"
                                        src={iconUrl(3, icon)}
                                        width={70}
                                    />
                                </div>
                                <div
                                    className={
                                        compact
                                            ? 'space-y-2'
                                            : 'flex flex-grow flex-col justify-start space-y-2'
                                    }>
                                    <h3
                                        className={
                                            compact
                                                ? 'text-lg font-bold text-gray-900 md:text-xl'
                                                : 'flex min-h-[56px] items-center justify-center text-lg font-bold text-gray-900 md:text-xl'
                                        }>
                                        {t(`services.item${index + 1}Title`)}
                                    </h3>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {t(`services.item${index + 1}Desc`)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <ScrollNav containerId="services-scroll-container" />
                </div>
            </div>
        </section>
    )
}

export function WhyAcwSection({
    compact,
    icons,
    namespace,
}: {
    compact: boolean
    icons: number[]
    namespace: string
}) {
    const t = useTranslations(namespace)
    const tCommon = useTranslations('Common')
    const columns = WHY_GRID[icons.length === 5 ? 5 : 4]

    return (
        <section className="w-full bg-white px-6 py-10 font-sans text-gray-900 md:px-16">
            <div className="mx-auto max-w-7xl space-y-16">
                <div className="space-y-2 text-center">
                    <div className="flex items-center justify-center space-x-1.5 text-sm font-semibold tracking-wide text-gray-500 uppercase">
                        <span
                            className={
                                compact
                                    ? undefined
                                    : 'bg-[#FFDE00] px-1.5 font-bold text-gray-900'
                            }>
                            {tCommon('ctaSection.why')}
                        </span>
                        <span className="bg-[#FFDE00] px-1.5 font-bold text-gray-900">
                            ACW İstanbul
                        </span>
                    </div>
                    <h2 className="text-3xl font-extrabold text-gray-900 md:text-5xl">
                        {t('whyAcw.title')}
                    </h2>
                </div>

                <div
                    className={
                        compact
                            ? `grid grid-cols-1 gap-8 sm:grid-cols-2 ${columns}`
                            : `grid grid-cols-1 items-stretch gap-8 sm:grid-cols-2 ${columns}`
                    }>
                    {icons.map((icon, index) => (
                        <div
                            className={
                                compact
                                    ? 'flex items-center space-x-4'
                                    : 'flex items-start space-x-4'
                            }
                            key={index}>
                            <div className="flex h-20 w-20 shrink-0 items-center justify-center bg-[#F4F6F8] p-[5px] text-gray-900 sm:h-[65px] sm:w-[65px]">
                                <Image
                                    alt=""
                                    className="h-full w-full object-contain"
                                    height={70}
                                    sizes="70px"
                                    src={iconUrl(3, icon)}
                                    width={70}
                                />
                            </div>
                            <div
                                className={
                                    compact
                                        ? 'space-y-1'
                                        : 'flex flex-grow flex-col justify-start space-y-1'
                                }>
                                <h3
                                    className={
                                        compact
                                            ? 'text-sm font-bold text-gray-900 md:text-base'
                                            : 'flex min-h-[48px] items-center text-sm font-bold text-gray-900 md:text-base'
                                    }>
                                    {t(`whyAcw.card${index + 1}Title`)}
                                </h3>
                                <p className="text-xs leading-relaxed text-gray-600">
                                    {t(`whyAcw.card${index + 1}Desc`)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

function ImportanceCard({
    compact,
    icon,
    index,
    isLast,
    namespace,
}: {
    compact: boolean
    icon: IconShape[]
    index: number
    isLast: boolean
    namespace: string
}) {
    const t = useTranslations(namespace)
    const columnBase = compact
        ? 'relative flex flex-col items-center space-y-4 px-4 text-center'
        : 'relative flex flex-col items-center justify-between space-y-4 px-4 text-center'

    return (
        <div
            className={
                !isLast
                    ? `${columnBase} lg:border-r lg:border-[#F2D065]/60`
                    : columnBase
            }>
            <div
                className={
                    compact
                        ? 'flex h-20 w-20 items-center justify-center text-gray-900'
                        : 'flex h-20 w-20 shrink-0 items-center justify-center text-gray-900'
                }>
                <svg
                    className="h-18 w-18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    viewBox="0 0 24 24">
                    <IconShapes shapes={icon} />
                </svg>
            </div>
            <div
                className={
                    compact
                        ? 'space-y-1.5'
                        : 'flex flex-grow flex-col justify-start space-y-1.5'
                }>
                <h4
                    className={
                        compact
                            ? 'text-base font-bold text-gray-900'
                            : 'flex min-h-[48px] items-center justify-center text-base font-bold text-gray-900'
                    }>
                    {t(`importanceSection.card${index + 1}Title`)}
                </h4>
                <p className="text-xs leading-relaxed text-gray-600">
                    {t(`importanceSection.card${index + 1}Desc`)}
                </p>
            </div>
        </div>
    )
}

function ImportanceIntro({ namespace }: { namespace: string }) {
    const t = useTranslations(namespace)

    return (
        <div className="bg-[#F2F4F5] px-6 py-20 md:px-16">
            <div className="mx-auto max-w-7xl">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                    <div className="space-y-8 lg:col-span-7">
                        <div className="space-y-4">
                            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
                                {t('importanceSection.mainTitle')}
                            </h2>
                            <p className="text-sm leading-relaxed text-gray-600 md:text-base">
                                {t('importanceSection.mainDesc')}
                            </p>
                        </div>
                        <div className="space-y-4 pt-2">
                            <h3 className="text-2xl font-bold text-gray-900 md:text-3xl">
                                {t('importanceSection.subTitle')}
                            </h3>
                            <p className="text-sm leading-relaxed text-gray-600 md:text-base">
                                {t('importanceSection.subDesc')}
                            </p>
                        </div>
                    </div>
                    <div className="flex flex-col justify-center space-y-6 lg:col-span-5 lg:border-l lg:border-gray-300 lg:pl-12">
                        <div>
                            <QuoteMark className="h-12 w-14 fill-current text-[#FFDE00]" />
                        </div>
                        <blockquote className="max-w-md text-xl leading-snug font-normal text-gray-800 md:text-2xl">
                            {t('importanceSection.quote')}
                        </blockquote>
                    </div>
                </div>
            </div>
        </div>
    )
}
