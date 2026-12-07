'use client'

import Image from 'next/image'

import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from '@/components/ui/dialog'

export interface WorkItem {
    descEn: string
    descTr: string
    image: string
    tagEn: string
    tagTr: string
    title: string
}

interface WorkLightboxProps {
    isTr: boolean
    onClose: () => void
    work: WorkItem
}

export function WorkLightbox({ isTr, onClose, work }: WorkLightboxProps) {
    return (
        <Dialog
            defaultOpen
            onOpenChange={open => {
                if (!open) onClose()
            }}>
            <DialogContent
                className="z-[1400] block max-w-4xl overflow-hidden rounded-2xl bg-white p-6 text-base text-black shadow-2xl ring-0 sm:max-w-4xl md:p-8"
                overlayClassName="z-[1400] bg-black/80 supports-backdrop-filter:backdrop-blur-sm"
                showCloseButton={false}>
                <DialogClose
                    aria-label="Close Modal"
                    className="absolute top-4 right-4 z-10 cursor-pointer rounded-full bg-gray-100 p-2 text-black transition-all hover:bg-gray-200">
                    ✕
                </DialogClose>

                <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-gray-900 md:col-span-7 md:aspect-[4/3]">
                        <Image
                            alt={work.title}
                            className="object-cover"
                            fill
                            sizes="(min-width: 768px) 470px, 100vw"
                            src={work.image}
                        />
                    </div>

                    <div className="space-y-4 md:col-span-5">
                        <span className="inline-block text-xs font-bold tracking-wider text-[#FFB800] uppercase">
                            {isTr ? work.tagTr : work.tagEn}
                        </span>
                        <DialogTitle asChild>
                            <h3 className="text-2xl font-extrabold tracking-tight text-[#111111] md:text-3xl">
                                {work.title}
                            </h3>
                        </DialogTitle>
                        <DialogDescription asChild>
                            <p className="text-sm leading-relaxed text-gray-600">
                                {isTr ? work.descTr : work.descEn}
                            </p>
                        </DialogDescription>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
