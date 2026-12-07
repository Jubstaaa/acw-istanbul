'use client'

import { XIcon } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { CareerForm } from '@/components/career-form/career-form'
import {
    ModalDialog,
    useModalTrigger,
} from '@/components/modal-dialog/modal-dialog'
import { DialogClose, DialogTitle } from '@/components/ui/dialog'

export function CareerModal() {
    const t = useTranslations('careers')
    const { close, open } = useModalTrigger('insan-kaynaklari')

    if (!open) return null

    return (
        <ModalDialog
            className="max-w-4xl rounded-[20px] bg-white p-6 md:p-10"
            onClose={close}>
            <div className="mb-4 flex items-start justify-between gap-4">
                <DialogTitle asChild>
                    <h2 className="text-2xl font-extrabold text-[#444]">
                        {t('title')}
                    </h2>
                </DialogTitle>
                <DialogClose
                    aria-label={t('close')}
                    className="text-ink-500 hover:text-ink-900 -mt-1 shrink-0 transition-colors">
                    <XIcon className="size-6" />
                </DialogClose>
            </div>
            <p className="mb-6 text-[#444] md:text-lg">{t('intro')}</p>
            <CareerForm />
        </ModalDialog>
    )
}
