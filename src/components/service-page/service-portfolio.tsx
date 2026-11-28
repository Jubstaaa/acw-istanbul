import { useTranslations } from 'next-intl'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'

export interface PortfolioItem {
    alt?: string
    src: string
}

export function ServicePortfolio({
    compact,
    items,
    namespace,
}: {
    compact: boolean
    items: PortfolioItem[]
    namespace: string
}) {
    const t = useTranslations(namespace)
    const [activeImage, setActiveImage] = useState<null | {
        src: string
        title: string
    }>(null)

    return (
        <div className="w-full bg-white px-6 py-14 font-sans text-gray-900 md:px-16">
            <div className="mx-auto max-w-7xl space-y-16">
                {!compact && (
                    <div className="space-y-2 text-center">
                        <span className="text-sm font-semibold tracking-wide text-[#FFDE00] uppercase">
                            {t('portfolio.sectionTopTitle')}
                        </span>
                        <h2 className="text-3xl font-extrabold text-gray-900 md:text-5xl">
                            {t('portfolio.title')}
                        </h2>
                        <p className="text-xs leading-relaxed text-gray-600 md:text-sm">
                            {t('portfolio.subtitle')}
                        </p>
                    </div>
                )}

                <div className="mb-[30px] grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {items.map((item, index) => (
                        <button
                            className="group flex cursor-pointer flex-col overflow-hidden rounded-none border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md"
                            key={item.src}
                            onClick={() => {
                                setActiveImage({
                                    src: item.src,
                                    title: t(`portfolio.item${index + 1}`),
                                })
                            }}
                            type="button">
                            <div className="h-48 w-full overflow-hidden bg-gray-100">
                                <img
                                    alt={item.alt}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    src={item.src}
                                />
                            </div>
                            <div
                                className="mt-auto flex items-center justify-between"
                                style={{
                                    padding: 'calc(var(--spacing) * 3)',
                                }}>
                                <h4 className="text-sm font-bold text-gray-900">
                                    {t(`portfolio.item${index + 1}`)}
                                </h4>
                                {compact ? (
                                    <svg
                                        className="h-5 w-5 shrink-0 text-gray-500 transition-colors group-hover:text-black"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M13 5l7 7-7 7M5 5l7 7-7 7"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                ) : (
                                    <span className="text-sm font-bold tracking-tighter text-gray-400 transition-colors group-hover:text-black">
                                        &gt;&gt;
                                    </span>
                                )}
                            </div>
                        </button>
                    ))}
                </div>

                <div className="flex justify-center pt-2">
                    <Link href="/referanslar">
                        <Button
                            className="cursor-pointer rounded-lg border-gray-300 px-10 py-4 text-sm font-bold text-gray-900 shadow-sm transition-all hover:bg-black hover:text-white"
                            variant="outline">
                            {t('portfolio.btnAll')}
                        </Button>
                    </Link>
                </div>
            </div>

            {activeImage && (
                <button
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
                    onClick={() => {
                        setActiveImage(null)
                    }}
                    type="button">
                    <button
                        className="relative flex max-h-[90vh] max-w-5xl flex-col items-center overflow-hidden rounded-2xl bg-white p-4 shadow-2xl"
                        onClick={e => {
                            e.stopPropagation()
                        }}
                        type="button">
                        <button
                            className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/50 text-white transition-all hover:bg-black"
                            onClick={() => {
                                setActiveImage(null)
                            }}>
                            ✕
                        </button>
                        <img
                            alt="Büyük Görsel"
                            className="mb-4 max-h-[75vh] w-auto max-w-full rounded-xl object-contain"
                            src={activeImage.src}
                        />
                        <h3 className="text-center text-lg font-bold text-gray-900">
                            {activeImage.title}
                        </h3>
                    </button>
                </button>
            )}
        </div>
    )
}
