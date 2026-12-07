'use client'

import { XIcon } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { ContactForm } from '@/components/contact-form/contact-form'
import {
    ModalDialog,
    useModalTrigger,
} from '@/components/modal-dialog/modal-dialog'
import { DialogClose } from '@/components/ui/dialog'

export function QuoteModal() {
    const t = useTranslations('contact')
    const { close, open } = useModalTrigger('teklif-al')

    if (!open) return null

    return (
        <ModalDialog
            className="max-w-2xl"
            label={t('quoteModalTitle')}
            onClose={close}>
            <DialogClose
                aria-label={t('quoteModalClose')}
                className="absolute -top-9 right-0 z-10 text-white/80 transition-colors hover:text-white">
                <XIcon className="size-7" />
            </DialogClose>
            <ContactForm />
        </ModalDialog>
    )
}
