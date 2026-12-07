'use client'

import type { ReactNode } from 'react'

import { cn } from 'cn'
import { Dialog as DialogPrimitive } from 'radix-ui'
import { useEffect, useState } from 'react'

import {
    Dialog,
    DialogOverlay,
    DialogPortal,
    DialogTitle,
} from '@/components/ui/dialog'

export function ModalDialog({
    children,
    className,
    label,
    onClose,
}: {
    children: ReactNode
    className?: string
    label?: string
    onClose: () => void
}) {
    return (
        <Dialog
            defaultOpen
            onOpenChange={open => {
                if (!open) onClose()
            }}>
            <DialogPortal>
                <DialogOverlay className="z-[1400] flex items-start justify-center overflow-y-auto bg-black/70 p-4 py-10 supports-backdrop-filter:backdrop-blur-none">
                    <DialogPrimitive.Content
                        aria-describedby={undefined}
                        className={cn(
                            'relative w-full outline-none',
                            className
                        )}>
                        {label ? (
                            <DialogTitle className="sr-only">
                                {label}
                            </DialogTitle>
                        ) : null}
                        {children}
                    </DialogPrimitive.Content>
                </DialogOverlay>
            </DialogPortal>
        </Dialog>
    )
}

export function useModalTrigger(name: string) {
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const onClick = (event: MouseEvent) => {
            const target = event.target as Element | null
            if (target?.closest(`[data-modal="${name}"]`)) {
                event.preventDefault()
                setOpen(true)
            }
        }
        document.addEventListener('click', onClick)
        return () => {
            document.removeEventListener('click', onClick)
        }
    }, [name])

    const close = () => {
        setOpen(false)
    }

    return { close, open }
}
