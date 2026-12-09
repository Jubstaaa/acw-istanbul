import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogTitle,
} from '@/components/ui/dialog'
import { Link } from '@/i18n/navigation'

export interface PortfolioItem {
    alt?: string
    src: string
}

interface ActiveImage {
    src: string
    title: string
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
    const [activeImage, setActiveImage] = useState<ActiveImage | null>(null)

    return (
        <div className="w-full bg-white px-6 py-14 font-sans text-gray-900 md:px-16">
            <div className="mx-auto max-w-7xl space-y-16">
                {!compact && (
                    <div className="space-y-2 text-center">
                        <span className="bg-[#FFDE00] px-1.5 text-sm font-semibold tracking-wide text-gray-900 uppercase">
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
                        <PortfolioCard
                            compact={compact}
                            item={item}
                            key={item.src}
                            onOpen={setActiveImage}
                            title={t(`portfolio.item${index + 1}`)}
                        />
                    ))}
                </div>

                <div className="flex justify-center pt-2">
                    <Button
                        asChild
                        className="cursor-pointer rounded-lg border-gray-300 px-10 py-4 text-sm font-bold text-gray-900 shadow-sm transition-all hover:bg-black hover:text-white"
                        variant="outline">
                        <Link href="/referanslar">{t('portfolio.btnAll')}</Link>
                    </Button>
                </div>
            </div>

            {activeImage && (
                <PortfolioLightbox
                    image={activeImage}
                    onClose={() => {
                        setActiveImage(null)
                    }}
                />
            )}
        </div>
    )
}

function PortfolioCard({
    compact,
    item,
    onOpen,
    title,
}: {
    compact: boolean
    item: PortfolioItem
    onOpen: (image: ActiveImage) => void
    title: string
}) {
    return (
        <button
            className="group flex cursor-pointer flex-col overflow-hidden rounded-none border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md"
            onClick={() => {
                onOpen({ src: item.src, title })
            }}
            type="button">
            <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                <Image
                    alt={item.alt ?? ''}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    src={item.src}
                />
            </div>
            <div
                className="mt-auto flex items-center justify-between"
                style={{
                    padding: 'calc(var(--spacing) * 3)',
                }}>
                <h3 className="text-sm font-bold text-gray-900">{title}</h3>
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
    )
}

function PortfolioLightbox({
    image,
    onClose,
}: {
    image: ActiveImage
    onClose: () => void
}) {
    return (
        <Dialog
            defaultOpen
            onOpenChange={open => {
                if (!open) onClose()
            }}>
            <DialogContent
                aria-describedby={undefined}
                className="z-[1400] flex max-h-[90vh] w-auto max-w-5xl flex-col items-center overflow-hidden rounded-2xl bg-white p-4 shadow-2xl ring-0 sm:max-w-5xl"
                overlayClassName="z-[1400] bg-black/85 supports-backdrop-filter:backdrop-blur-sm"
                showCloseButton={false}>
                <DialogClose className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/50 text-white transition-all hover:bg-black">
                    ✕
                </DialogClose>
                <Image
                    alt="Büyük Görsel"
                    className="mb-4 max-h-[75vh] w-auto max-w-full rounded-xl object-contain"
                    height={1200}
                    sizes="90vw"
                    src={image.src}
                    width={1600}
                />
                <DialogTitle asChild>
                    <h3 className="text-center text-lg font-bold text-gray-900">
                        {image.title}
                    </h3>
                </DialogTitle>
            </DialogContent>
        </Dialog>
    )
}
