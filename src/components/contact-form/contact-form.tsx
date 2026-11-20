'use client'

import { useState } from 'react'

import { useForm } from 'react-hook-form'

import Image from 'next/image'

import {
    faBriefcase,
    faBriefcase as faBriefcaseIcon,
    faBuilding,
    faCheck,
    faChevronDown,
    faCircleCheck,
    faEnvelope,
    faLock,
    faPaperPlane,
    faPhone,
    faStar,
    faUser,
    faUserGroup,
} from '@fortawesome/free-solid-svg-icons'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLocale, useTranslations } from 'next-intl'
//import { z } from 'zod'

import { Turnstile } from '@/components/turnstile/turnstile'
import { FaIcon } from '@/components/ui/fa-icon'
import type { Locale } from '@/i18n/routing'
import { CDN_BASE } from '@/lib/cdn'
import { type ContactInput, contactSchema } from '@/lib/contact-schema'
import { trackMetaEvent } from '@/lib/tracking'
import { cn } from '@/lib/utils'

export function ContactForm() {
    const locale = useLocale() as Locale
    const isTr = locale === 'tr'
    const t = useTranslations('contact')
    const [turnstileToken, setTurnstileToken] = useState<string | null>(null)
    const [turnstileResets, setTurnstileResets] = useState(0)
    const [selectedModel, setSelectedModel] = useState<
        'B2B' | 'B2C' | 'Her İkisi'
    >('B2B')

    const {
        formState: { errors, isSubmitSuccessful, isSubmitting },
        handleSubmit,
        register,
        setError,
        setValue,
    } = useForm<ContactInput>({
        defaultValues: { businessModel: 'B2B', website: '' },
        resolver: zodResolver(contactSchema),
    })

    const failSubmission = () => {
        setError('root', { message: t('error') })
        setTurnstileToken(null)
        setTurnstileResets(count => count + 1)
    }

    const onSubmit = async (values: ContactInput) => {
        let res: Response
        try {
            res = await fetch('/api/contact', {
                body: JSON.stringify({ ...values, turnstileToken }),
                headers: { 'Content-Type': 'application/json' },
                method: 'POST',
            })
        } catch {
            failSubmission()
            return
        }
        if (!res.ok) {
            failSubmission()
            return
        }

        // BAŞARILI FORM GÖNDERİMİ (Success Callback / Event Tetikleme)
        if (typeof window !== 'undefined') {
            const w = window as Window & {
                gtag?: (...args: unknown[]) => void
            }
            if (typeof w.gtag === 'function') {
                w.gtag('event', 'conversion', {
                    send_to: 'AW-934639695/smA8CNDczuccEM_w1b0D',
                })
            }
        }

        trackMetaEvent('Lead')
    }

    if (isSubmitSuccessful && !errors.root) {
        return (
            <div className="flex flex-col items-center justify-center rounded-[30px] border border-[#FFDE00]/40 bg-white p-12 text-center shadow-xl">
                <FaIcon
                    className="size-14 text-[#FFDE00]"
                    icon={faCircleCheck}
                />
                <p className="mt-4 text-xl font-bold text-gray-900">
                    {isTr
                        ? 'Ön görüşme talebiniz başarıyla alındı.'
                        : 'Your consultation request has been received.'}
                </p>
                <p className="mt-2 text-sm text-gray-600">
                    {isTr
                        ? 'En kısa sürede sizinle iletişime geçeceğiz.'
                        : 'We will get in touch with you shortly.'}
                </p>
            </div>
        )
    }

    return (
        <div className="rounded-[30px] bg-white p-8 text-gray-900 shadow-[0_30px_60px_rgba(0,0,0,0.5)] md:p-12">
            {/* Form Üst Bilgi Kartı */}
            <div className="mb-8 flex items-center gap-4 border-b border-gray-100 pb-6">
                <div className="flex h-15 w-15 shrink-0 items-center justify-center">
                    <Image
                        alt="Form Icon"
                        className="h-full w-full rounded-full object-cover"
                        height={60}
                        src={`${CDN_BASE}/media/form-icon.png`}
                        width={60}
                    />
                </div>
                <div>
                    <h3 className="text-xl font-extrabold text-gray-900 md:text-2xl">
                        {isTr
                            ? 'Marka & Proje Değerlendirme Formu'
                            : 'Brand & Project Evaluation Form'}
                    </h3>
                    <p className="mt-0.5 text-xs text-gray-500 md:text-sm">
                        {isTr
                            ? 'Markanızı, hedeflerinizi ve ihtiyaçlarınızı kısaca paylaşın. Ekibimiz başvurunuzu inceleyerek uygun çalışma modeli için sizinle iletişime geçsin.'
                            : 'Briefly share your brand, goals, and needs. Our team will review your application.'}
                    </p>
                </div>
            </div>

            <form
                className="grid gap-6 sm:grid-cols-2"
                onSubmit={handleSubmit(onSubmit)}>
                <input
                    autoComplete="off"
                    className="hidden"
                    tabIndex={-1}
                    type="text"
                    {...register('website')}
                />

                {/* Ad Soyad */}
                <Field
                    error={errors.name}
                    label={isTr ? 'Ad Soyad' : 'Full Name'}>
                    <div className="relative">
                        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                            <FaIcon className="size-4" icon={faUser} />
                        </span>
                        <input
                            className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pr-4 pl-11 text-sm text-gray-900 transition-all outline-none placeholder:text-gray-400 focus:border-[#FFDE00] focus:ring-2 focus:ring-[#FFDE00]/20"
                            placeholder={
                                isTr ? 'Adınız Soyadınız' : 'Your Full Name'
                            }
                            {...register('name')}
                        />
                    </div>
                </Field>

                {/* Firma Adı */}
                <Field
                    error={errors.company}
                    label={isTr ? 'Firma Adı' : 'Company Name'}>
                    <div className="relative">
                        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                            <FaIcon className="size-4" icon={faBuilding} />
                        </span>
                        <input
                            className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pr-4 pl-11 text-sm text-gray-900 transition-all outline-none placeholder:text-gray-400 focus:border-[#FFDE00] focus:ring-2 focus:ring-[#FFDE00]/20"
                            placeholder={
                                isTr
                                    ? 'Firma / Marka Adınız'
                                    : 'Company / Brand Name'
                            }
                            {...register('company')}
                        />
                    </div>
                </Field>

                {/* Telefon / WhatsApp */}
                <Field
                    error={errors.phone}
                    label={isTr ? 'Telefon / WhatsApp' : 'Phone / WhatsApp'}>
                    <div className="relative">
                        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                            <FaIcon className="size-4" icon={faPhone} />
                        </span>
                        <input
                            className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pr-4 pl-11 text-sm text-gray-900 transition-all outline-none placeholder:text-gray-400 focus:border-[#FFDE00] focus:ring-2 focus:ring-[#FFDE00]/20"
                            placeholder="05XX XXX XX XX"
                            type="tel"
                            {...register('phone')}
                        />
                    </div>
                </Field>

                {/* E-posta */}
                <Field error={errors.email} label={isTr ? 'E-posta' : 'Email'}>
                    <div className="relative">
                        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                            <FaIcon className="size-4" icon={faEnvelope} />
                        </span>
                        <input
                            className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pr-4 pl-11 text-sm text-gray-900 transition-all outline-none placeholder:text-gray-400 focus:border-[#FFDE00] focus:ring-2 focus:ring-[#FFDE00]/20"
                            placeholder="ornek@firman.com"
                            type="email"
                            {...register('email')}
                        />
                    </div>
                </Field>

                {/* Sektörünüz */}
                <Field
                    className="sm:col-span-2"
                    error={errors.sector}
                    label={isTr ? 'Sektörünüz' : 'Your Sector'}>
                    <div className="relative">
                        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                            <FaIcon className="size-4" icon={faBriefcase} />
                        </span>
                        <input
                            className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pr-4 pl-11 text-sm text-gray-900 transition-all outline-none placeholder:text-gray-400 focus:border-[#FFDE00] focus:ring-2 focus:ring-[#FFDE00]/20"
                            placeholder={
                                isTr ? 'Sektörünüzü yazın' : 'Enter your sector'
                            }
                            {...register('sector')}
                        />
                    </div>
                </Field>

                {/* İş Modeliniz (Sol Kolon) */}
                <div>
                    <span className="mb-2 block text-sm font-bold text-gray-800">
                        {isTr ? 'İş Modeliniz' : 'Business Model'}{' '}
                        <span className="text-red-500">*</span>
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                        {[
                            {
                                icon: faBriefcaseIcon,
                                name: 'B2B',
                                value: 'B2B' as const,
                            },
                            {
                                icon: faUser,
                                name: 'B2C',
                                value: 'B2C' as const,
                            },
                            {
                                icon: faUserGroup,
                                name: isTr ? 'Her İkisi' : 'Both',
                                value: 'Her İkisi' as const,
                            },
                        ].map(item => {
                            const isSelected = selectedModel === item.value
                            return (
                                <button
                                    key={item.name}
                                    type="button"
                                    className={cn(
                                        'flex cursor-pointer items-center justify-between rounded-xl border px-1.5 py-3 text-xs font-bold transition-all',
                                        isSelected
                                            ? 'border-[#FFDE00] bg-white text-gray-900 shadow-sm ring-1 ring-[#FFDE00]'
                                            : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                                    )}
                                    onClick={() => {
                                        setSelectedModel(item.value)
                                        setValue('businessModel', item.value)
                                    }}>
                                    <div className="flex items-center gap-1">
                                        <FaIcon
                                            icon={item.icon}
                                            className={cn(
                                                'size-3.5 shrink-0',
                                                isSelected
                                                    ? 'text-gray-900'
                                                    : 'text-gray-400'
                                            )}
                                        />
                                        <span className="text-[11px] font-semibold">
                                            {item.name}
                                        </span>
                                    </div>
                                    {isSelected ? (
                                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FFDE00] text-[9px] text-white">
                                            ✓
                                        </span>
                                    ) : (
                                        <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-gray-300" />
                                    )}
                                </button>
                            )
                        })}
                    </div>
                    {errors.businessModel && (
                        <span className="mt-1 block text-xs text-red-600">
                            {errors.businessModel.message}
                        </span>
                    )}
                </div>

                {/* Öncelikli Hedefiniz (Sağ Kolon - Yeni Liste) */}
                <div className="flex flex-col gap-2">
                    <span className="text-sm font-bold text-gray-800">
                        {isTr ? 'Öncelikli Hedefiniz' : 'Primary Goal'}{' '}
                        <span className="text-red-500">*</span>
                    </span>
                    <div className="relative">
                        <select
                            className="w-full cursor-pointer appearance-none rounded-xl border border-gray-200 bg-white py-3.5 pr-10 pl-4 text-sm text-gray-900 transition-all outline-none focus:border-[#FFDE00] focus:ring-2 focus:ring-[#FFDE00]/20"
                            defaultValue=""
                            {...register('goal')}>
                            <option disabled value="">
                                {isTr
                                    ? 'Öncelikli hedefinizi seçiniz'
                                    : 'Select your primary goal'}
                            </option>
                            <option value="Satışlarımı artırmak">
                                {isTr
                                    ? 'Satışlarımı artırmak'
                                    : 'Increase my sales'}
                            </option>
                            <option value="Yeni müşteriler / lead elde etmek">
                                {isTr
                                    ? 'Yeni müşteriler / lead elde etmek'
                                    : 'Acquire new customers / leads'}
                            </option>
                            <option value="Marka bilinirliğini artırmak">
                                {isTr
                                    ? 'Marka bilinirliğini artırmak'
                                    : 'Increase brand awareness'}
                            </option>
                            <option value="Sosyal medyayı büyütmek">
                                {isTr
                                    ? 'Sosyal medyayı büyütmek'
                                    : 'Grow social media'}
                            </option>
                            <option value="Web sitesi / e-ticaret performansını geliştirmek">
                                {isTr
                                    ? 'Web sitesi / e-ticaret performansını geliştirmek'
                                    : 'Improve website / e-commerce performance'}
                            </option>
                            <option value="Markamı yeniden konumlandırmak">
                                {isTr
                                    ? 'Markamı yeniden konumlandırmak'
                                    : 'Reposition my brand'}
                            </option>
                            <option value="Diğer">
                                {isTr ? 'Diğer' : 'Other'}
                            </option>
                        </select>
                        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-gray-500">
                            <FaIcon className="size-3.5" icon={faChevronDown} />
                        </span>
                    </div>
                    {errors.goal && (
                        <span className="text-xs font-medium text-red-600">
                            {errors.goal.message}
                        </span>
                    )}
                </div>

                {/* Bilgilendirme Sarı Kutu */}
                <div className="grid items-center gap-4 rounded-2xl border border-[#F2D065]/40 bg-[#FFFDF0] p-5 sm:col-span-2 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                        <div className="mt-0.5 text-[#D4AF37]">
                            <FaIcon className="size-5" icon={faStar} />
                        </div>
                        <span className="text-sm font-extrabold whitespace-nowrap text-gray-900">
                            {isTr
                                ? 'Başvurunuz sonrasında:'
                                : 'After your application:'}
                        </span>
                    </div>
                    <div className="space-y-1.5 text-xs font-semibold text-gray-700">
                        <div className="flex items-center gap-2">
                            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#FFDE00] text-[10px] text-white">
                                <FaIcon
                                    className="size-2.5 text-white"
                                    icon={faCheck}
                                />
                            </span>
                            {isTr
                                ? 'Ücretsiz marka ve reklam analizi'
                                : 'Free brand & ad analysis'}
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#FFDE00] text-[10px] text-white">
                                <FaIcon
                                    className="size-2.5 text-white"
                                    icon={faCheck}
                                />
                            </span>
                            {isTr
                                ? 'Size özel strateji önerisi'
                                : 'Custom strategy proposal'}
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#FFDE00] text-[10px] text-white">
                                <FaIcon
                                    className="size-2.5 text-white"
                                    icon={faCheck}
                                />
                            </span>
                            {isTr
                                ? 'Kişiye özel danışmanlık görüşmesi'
                                : 'Personal consultation meeting'}
                        </div>
                    </div>
                </div>

                {/* Turnstile ve Gönder Butonu */}
                <div className="pt-2 sm:col-span-2">
                    <Turnstile
                        resetKey={turnstileResets}
                        onVerify={setTurnstileToken}
                    />
                    <button
                        className="mt-4 flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#FFDE00] px-6 py-4 text-base font-extrabold tracking-wide text-gray-900 uppercase shadow-lg transition-all hover:bg-[#e6c800] hover:shadow-xl disabled:opacity-60"
                        disabled={isSubmitting}
                        type="submit">
                        {!isSubmitting && (
                            <FaIcon className="size-5" icon={faPaperPlane} />
                        )}
                        {isSubmitting
                            ? isTr
                                ? 'Gönderiliyor...'
                                : 'Sending...'
                            : isTr
                              ? 'ÜCRETSİZ ÖN GÖRÜŞME TALEP ET'
                              : 'REQUEST FREE CONSULTATION'}
                    </button>
                    {errors.root && (
                        <p
                            className="mt-3 text-center text-sm text-red-600"
                            role="alert">
                            {errors.root.message}
                        </p>
                    )}
                    <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-gray-400">
                        <FaIcon
                            className="size-3.5 text-gray-400"
                            icon={faLock}
                        />
                        {t('privacyNote')}
                    </p>
                </div>
            </form>
        </div>
    )
}

function Field({
    children,
    className,
    error,
    label,
}: {
    children: React.ReactNode
    className?: string
    error?: { message?: string }
    label: string
}) {
    return (
        <label className={cn('flex flex-col gap-2', className)}>
            <span className="text-sm font-bold text-gray-800">
                {label} <span className="text-red-500">*</span>
            </span>
            {children}
            {error && (
                <span className="text-xs font-medium text-red-600">
                    {error.message}
                </span>
            )}
        </label>
    )
}
