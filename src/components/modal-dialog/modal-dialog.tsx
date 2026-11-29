'use client'

import { type ReactNode, useEffect, useRef, useState } from 'react'

export function ModalDialog({
    children,
    closeLabel,
    label,
    onClose,
}: {
    children: ReactNode
    closeLabel: string
    label: string
    onClose: () => void
}) {
    const dialog = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        const element = dialog.current
        element?.showModal()
        document.body.style.overflow = 'hidden'
        return () => {
            element?.close()
            document.body.style.overflow = ''
        }
    }, [])

    return (
        <dialog
            aria-label={label}
            className="m-0 h-full max-h-none w-full max-w-none items-start justify-center overflow-y-auto border-0 bg-black/70 p-4 py-10 backdrop:bg-transparent open:flex"
            onCancel={event => {
                event.preventDefault()
                onClose()
            }}
            ref={dialog}>
            <button
                aria-label={closeLabel}
                className="fixed inset-0 cursor-default"
                onClick={onClose}
                tabIndex={-1}
                type="button"
            />
            <div className="pointer-events-none relative flex w-full justify-center *:pointer-events-auto">
                {children}
            </div>
        </dialog>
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
