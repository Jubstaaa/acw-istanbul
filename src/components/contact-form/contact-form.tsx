'use client'

import {
    faBriefcase,
    faBuilding,
    faCircleCheck,
    faEnvelope,
    faLock,
    faPaperPlane,
    faPhone,
    faUser,
} from '@fortawesome/free-solid-svg-icons'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import {
    type FieldErrors,
    useForm,
    type UseFormRegister,
    useWatch,
} from 'react-hook-form'

import { Turnstile } from '@/components/turnstile/turnstile'
import { useTurnstileSubmit } from '@/components/turnstile/use-turnstile-submit'
import { FaIcon } from '@/components/ui/fa-icon'
import { CDN_BASE } from '@/lib/cdn'
import { type ContactInput, contactSchema } from '@/lib/forms/contact-schema'
import { trackAdsConversion, trackMetaEvent } from '@/lib/tracking'

import {
    BusinessModelPicker,
    ConsultationPerks,
    GoalSelect,
    IconField,
} from './contact-fields'

export function ContactForm() {
    const t = useTranslations('contactForm')
    const tContact = useTranslations('contact')
    const {
        control,
        formState: { errors, isSubmitSuccessful, isSubmitting },
        handleSubmit,
        register,
        setError,
        setValue,
    } = useForm<ContactInput>({
        defaultValues: { businessModel: 'B2B', website: '' },
        resolver: zodResolver(contactSchema),
    })
    const businessModel = useWatch({ control, name: 'businessModel' })
    const turnstile = useTurnstileSubmit(setError, tContact('error'))

    const onSubmit = async (values: ContactInput) => {
        const delivered = await turnstile.send(() =>
            fetch('/api/contact', {
                body: JSON.stringify({
                    ...values,
                    turnstileToken: turnstile.token,
                }),
                headers: { 'Content-Type': 'application/json' },
                method: 'POST',
            })
        )
        if (!delivered) return

        trackAdsConversion()
        trackMetaEvent('Lead')
    }

    if (isSubmitSuccessful && !errors.root) {
        return <ContactSuccess />
    }

    return (
        <div className="rounded-[30px] bg-white p-8 text-gray-900 shadow-[0_30px_60px_rgba(0,0,0,0.5)] md:p-12">
            <ContactHeader />

            <form
                className="grid gap-6 sm:grid-cols-2"
                onSubmit={e => {
                    void handleSubmit(onSubmit)(e)
                }}>
                <input
                    autoComplete="off"
                    className="hidden"
                    tabIndex={-1}
                    type="text"
                    {...register('website')}
                />

                <ContactTextFields errors={errors} register={register} />

                <BusinessModelPicker
                    error={errors.businessModel}
                    onChange={model => {
                        setValue('businessModel', model)
                    }}
                    value={businessModel}
                />
                <GoalSelect
                    error={errors.goal}
                    registration={register('goal')}
                />
                <ConsultationPerks />

                <div className="pt-2 sm:col-span-2">
                    <Turnstile
                        onVerify={turnstile.setToken}
                        resetKey={turnstile.resetKey}
                    />
                    <button
                        className="mt-4 flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#FFDE00] px-6 py-4 text-base font-extrabold tracking-wide text-gray-900 uppercase shadow-lg transition-all hover:bg-[#e6c800] hover:shadow-xl disabled:opacity-60"
                        disabled={isSubmitting}
                        type="submit">
                        {!isSubmitting && (
                            <FaIcon className="size-5" icon={faPaperPlane} />
                        )}
                        {isSubmitting ? t('sending') : t('submit')}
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
                        {tContact('privacyNote')}
                    </p>
                </div>
            </form>
        </div>
    )
}

function ContactHeader() {
    const t = useTranslations('contactForm')

    return (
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
                    {t('title')}
                </h3>
                <p className="mt-0.5 text-xs text-gray-500 md:text-sm">
                    {t('intro')}
                </p>
            </div>
        </div>
    )
}

function ContactSuccess() {
    const t = useTranslations('contactForm')

    return (
        <div className="flex flex-col items-center justify-center rounded-[30px] border border-[#FFDE00]/40 bg-white p-12 text-center shadow-xl">
            <FaIcon className="size-14 text-[#FFDE00]" icon={faCircleCheck} />
            <p className="mt-4 text-xl font-bold text-gray-900">
                {t('successTitle')}
            </p>
            <p className="mt-2 text-sm text-gray-600">{t('successBody')}</p>
        </div>
    )
}

function ContactTextFields({
    errors,
    register,
}: {
    errors: FieldErrors<ContactInput>
    register: UseFormRegister<ContactInput>
}) {
    const t = useTranslations('contactForm')

    return (
        <>
            <IconField
                error={errors.name}
                icon={faUser}
                label={t('name')}
                placeholder={t('namePlaceholder')}
                {...register('name')}
            />
            <IconField
                error={errors.company}
                icon={faBuilding}
                label={t('company')}
                placeholder={t('companyPlaceholder')}
                {...register('company')}
            />
            <IconField
                error={errors.phone}
                icon={faPhone}
                label={t('phone')}
                placeholder="05XX XXX XX XX"
                type="tel"
                {...register('phone')}
            />
            <IconField
                error={errors.email}
                icon={faEnvelope}
                label={t('email')}
                placeholder="ornek@firman.com"
                type="email"
                {...register('email')}
            />
            <IconField
                className="sm:col-span-2"
                error={errors.sector}
                icon={faBriefcase}
                label={t('sector')}
                placeholder={t('sectorPlaceholder')}
                {...register('sector')}
            />
        </>
    )
}
