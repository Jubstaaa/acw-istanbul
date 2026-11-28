'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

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
    const dialog = useRef<HTMLDialogElement>(null)
    const closeButton = useRef<HTMLButtonElement>(null)

    useEffect(() => {
        const opener = document.activeElement as HTMLElement | null
        dialog.current?.showModal()
        closeButton.current?.focus()
        return () => opener?.focus()
    }, [])

    return (
        <dialog
            aria-label={work.title}
            className="m-0 h-full max-h-none w-full max-w-none border-0 bg-transparent p-0 backdrop:bg-transparent"
            onCancel={event => {
                event.preventDefault()
                onClose()
            }}
            ref={dialog}>
            <div className="animate-fadeIn fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
                <button
                    aria-label="Close Modal"
                    className="absolute inset-0 cursor-default"
                    onClick={onClose}
                    tabIndex={-1}
                    type="button"
                />
                <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white p-6 text-black shadow-2xl md:p-8">
                    <button
                        aria-label="Close Modal"
                        className="absolute top-4 right-4 z-10 cursor-pointer rounded-full bg-gray-100 p-2 text-black transition-all hover:bg-gray-200"
                        onClick={onClose}
                        ref={closeButton}
                        type="button">
                        ✕
                    </button>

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
                            <h3 className="text-2xl font-extrabold tracking-tight text-[#111111] md:text-3xl">
                                {work.title}
                            </h3>
                            <p className="text-sm leading-relaxed text-gray-600">
                                {isTr ? work.descTr : work.descEn}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </dialog>
    )
}
