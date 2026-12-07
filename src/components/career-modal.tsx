'use client'

import { XIcon } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { CareerForm } from '@/components/career-form/career-form'
import {
    ModalDialog,
    useModalTrigger,
} from '@/components/modal-dialog/modal-dialog'

export function CareerModal() {
    const t = useTranslations('careers')
    const { close, open } = useModalTrigger('insan-kaynaklari')

    if (!open) return null

    return (
        <ModalDialog closeLabel={t('close')} label={t('title')} onClose={close}>
            <div className="relative w-full max-w-4xl rounded-[20px] bg-white p-6 md:p-10">
                <div className="mb-4 flex items-start justify-between gap-4">
                    <h2 className="text-2xl font-extrabold text-[#444]">
                        {t('title')}
                    </h2>
                    <button
                        aria-label={t('close')}
                        className="text-ink-500 hover:text-ink-900 -mt-1 shrink-0 transition-colors"
                        onClick={close}
                        type="button">
                        <XIcon className="size-6" />
                    </button>
                </div>
                <p className="mb-6 text-[#444] md:text-lg">{t('intro')}</p>
                <CareerForm />
            </div>
        </ModalDialog>
    )
}
