'use client'

import { useEffect } from 'react'

import { useSearchParams } from 'next/navigation'

import { AnimatePresence, motion } from 'framer-motion'

import { CareerForm } from '@/components/career-form/career-form'

interface CareerModalProps {
    defaultOpen?: boolean
}

export function CareerModal({ defaultOpen = false }: CareerModalProps) {
    const searchParams = useSearchParams()

    const modalParam = searchParams.get('modal')
    const careerParam = searchParams.get('insankaynaklari')

    // State yerine doğrudan URL parametresine göre açık/kapalı durumunu hesaplıyoruz (Linter hatası sıfırlanır)
    const open =
        defaultOpen || modalParam === 'career' || careerParam === 'true'

    const handleOpen = () => {
        window.history.pushState({}, '', '?modal=career')
        // URL değiştiği an Next.js re-render tetikler ve modal açılır
        window.dispatchEvent(new PopStateEvent('popstate'))
    }

    // Menüdeki butonlara tıklandığında modalı aç
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const trigger = (e.target as HTMLElement)?.closest?.(
                '[data-modal="insan-kaynaklari"]'
            )
            if (trigger) {
                e.preventDefault()
                handleOpen()
            }
        }
        document.addEventListener('click', onClick)
        return () => document.removeEventListener('click', onClick)
    }, [])

    // Scroll kilidi
    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : ''
        return () => {
            document.body.style.overflow = ''
        }
    }, [open])

    const close = () => {
        const params = new URLSearchParams(searchParams.toString())
        params.delete('modal')
        params.delete('insankaynaklari')
        const query = params.toString()
        const currentPath = window.location.pathname
        window.history.replaceState(
            {},
            '',
            query ? `${currentPath}?${query}` : currentPath
        )
        window.dispatchEvent(new PopStateEvent('popstate'))
    }

    // ESC tuşu ile kapatma
    useEffect(() => {
        if (!open) return
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open, searchParams])

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto bg-black/70 p-4 py-10"
                    exit={{ opacity: 0 }}
                    initial={{ opacity: 0 }}
                    onClick={e => e.target === e.currentTarget && close()}>
                    <motion.div
                        animate={{ scale: 1, y: 0 }}
                        className="relative my-auto w-full max-w-7xl overflow-hidden border border-[#dbdcdc] bg-white shadow-2xl"
                        exit={{ scale: 0.95, y: 20 }}
                        initial={{ scale: 0.95, y: 20 }}
                        transition={{
                            duration: 0.25,
                            ease: [0.16, 1, 0.3, 1],
                        }}>
                        <CareerForm onClose={close} />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
