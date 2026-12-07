'use client'

import { XIcon } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { ContactForm } from '@/components/contact-form/contact-form'
import {
    ModalDialog,
    useModalTrigger,
} from '@/components/modal-dialog/modal-dialog'

export function QuoteModal() {
    const t = useTranslations('contact')
    const { close, open } = useModalTrigger('teklif-al')

    if (!open) return null

    return (
        <ModalDialog
            closeLabel={t('quoteModalClose')}
            label={t('quoteModalTitle')}
            onClose={close}>
            <div className="relative w-full max-w-2xl">
                <button
                    aria-label={t('quoteModalClose')}
                    className="absolute -top-9 right-0 z-10 text-white/80 transition-colors hover:text-white"
                    onClick={close}
                    type="button">
                    <XIcon className="size-7" />
                </button>
                <ContactForm />
            </div>
        </ModalDialog>
    )
}
