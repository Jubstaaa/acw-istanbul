'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import {
    BanknoteIcon,
    BriefcaseIcon,
    CircleCheckIcon,
    LinkIcon,
    MailIcon,
    MapPinIcon,
    PhoneIcon,
    SendIcon,
    StickyNoteIcon,
    UserIcon,
} from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import {
    type FieldErrors,
    useForm,
    type UseFormRegister,
} from 'react-hook-form'

import type { Locale } from '@/i18n/routing'

import { Turnstile } from '@/components/turnstile/turnstile'
import { useTurnstileSubmit } from '@/components/turnstile/use-turnstile-submit'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { hrPositions } from '@/content/site-config'
import {
    acceptList,
    type CareerInput,
    CV_TYPES,
    makeCareerSchema,
    PORTFOLIO_TYPES,
    TURNSTILE_HEADER,
} from '@/lib/forms/career-schema'
import { TR_CITIES } from '@/lib/forms/tr-cities'

import { Field, FileDrop, Select } from './career-fields'

const optionalFields = ['sehir', 'maas', 'not', 'portfolioLink'] as const

export function CareerForm() {
    const locale = useLocale() as Locale
    const t = useTranslations('careers')
    const {
        formState: { errors, isSubmitSuccessful, isSubmitting },
        handleSubmit,
        register,
        setError,
    } = useForm<CareerInput>({
        resolver: zodResolver(makeCareerSchema(locale)),
    })

    const turnstile = useTurnstileSubmit(setError, t('error'))

    const onSubmit = async (values: CareerInput) => {
        const fd = toFormData(values)
        await turnstile.send(() =>
            fetch('/api/careers', {
                body: fd,
                headers: turnstile.token
                    ? { [TURNSTILE_HEADER]: turnstile.token }
                    : {},
                method: 'POST',
            })
        )
    }

    if (isSubmitSuccessful && !errors.root) {
        return <CareerSuccess message={t('success')} />
    }

    return (
        <form
            className="border-ink-900/10 grid gap-5 rounded-2xl border bg-white p-6 sm:grid-cols-2 md:rounded-[28px] md:p-10"
            onSubmit={e => {
                void handleSubmit(onSubmit)(e)
            }}>
            <CareerFields errors={errors} register={register} />

            <div className="sm:col-span-2">
                <Turnstile
                    onVerify={turnstile.setToken}
                    resetKey={turnstile.resetKey}
                />
                <Button
                    className="h-14 w-full rounded-xl text-sm font-bold tracking-wide uppercase transition-colors disabled:opacity-60"
                    disabled={isSubmitting}
                    type="submit"
                    variant="ink">
                    {isSubmitting ? t('sending') : t('submit')}
                    {!isSubmitting && <SendIcon className="size-4" />}
                </Button>
                {errors.root && (
                    <p
                        className="mt-3 text-center text-sm text-red-600"
                        role="alert">
                        {errors.root.message}
                    </p>
                )}
            </div>
        </form>
    )
}

function CareerAttachments({
    errors,
    register,
}: {
    errors: FieldErrors<CareerInput>
    register: UseFormRegister<CareerInput>
}) {
    const t = useTranslations('careers')

    return (
        <>
            <FileDrop
                accept={acceptList(CV_TYPES)}
                error={errors.cv}
                hint={t('cvHint')}
                label={t('cv')}
                registration={register('cv')}
            />
            <FileDrop
                accept={acceptList(PORTFOLIO_TYPES)}
                error={errors.portfolioFile ?? errors.portfolioLink}
                hint={t('portfolioHint')}
                label={t('portfolio')}
                registration={register('portfolioFile')}>
                <span className="text-ink-400 text-xs">{t('or')}</span>
                <div className="relative flex w-full items-center">
                    <LinkIcon className="text-ink-400 absolute left-3 size-3.5" />
                    <Input
                        className="py-2.5 pl-9 text-sm"
                        aria-label={t('portfolioLink')}
                        placeholder={t('portfolioLink')}
                        type="url"
                        {...register('portfolioLink')}
                    />
                </div>
            </FileDrop>
        </>
    )
}

function CareerFields({
    errors,
    register,
}: {
    errors: FieldErrors<CareerInput>
    register: UseFormRegister<CareerInput>
}) {
    const locale = useLocale() as Locale
    const t = useTranslations('careers')

    return (
        <>
            <Field error={errors.ad} icon={UserIcon} label={t('name')}>
                {control => (
                    <Input
                        {...control}
                        placeholder={t('name')}
                        {...register('ad')}
                    />
                )}
            </Field>
            <Field error={errors.telefon} icon={PhoneIcon} label={t('phone')}>
                {control => (
                    <Input
                        {...control}
                        placeholder="0 (5XX) XXX XX XX"
                        type="tel"
                        {...register('telefon')}
                    />
                )}
            </Field>
            <Field error={errors.email} icon={MailIcon} label={t('email')}>
                {control => (
                    <Input
                        {...control}
                        placeholder="ornek@eposta.com"
                        type="email"
                        {...register('email')}
                    />
                )}
            </Field>
            <Field
                error={errors.pozisyon}
                icon={BriefcaseIcon}
                label={t('position')}>
                {control => (
                    <Select
                        {...control}
                        placeholder={t('select')}
                        {...register('pozisyon')}>
                        {hrPositions.map(p => (
                            <option key={p.value} value={p.value}>
                                {p.label[locale]}
                            </option>
                        ))}
                    </Select>
                )}
            </Field>
            <Field error={errors.sehir} icon={MapPinIcon} label={t('city')}>
                {control => (
                    <Select
                        {...control}
                        placeholder={t('citySelect')}
                        {...register('sehir')}>
                        {TR_CITIES.map(city => (
                            <option key={city} value={city}>
                                {city}
                            </option>
                        ))}
                        <option value={t('cityOther')}>{t('cityOther')}</option>
                    </Select>
                )}
            </Field>
            <Field error={errors.maas} icon={BanknoteIcon} label={t('salary')}>
                {control => (
                    <Input
                        {...control}
                        placeholder={t('salaryPlaceholder')}
                        {...register('maas')}
                    />
                )}
            </Field>
            <Field
                className="sm:col-span-2"
                error={errors.not}
                icon={StickyNoteIcon}
                label={t('note')}>
                {control => (
                    <Textarea
                        {...control}
                        className="h-28 resize-none"
                        placeholder={t('notePlaceholder')}
                        {...register('not')}
                    />
                )}
            </Field>

            <CareerAttachments errors={errors} register={register} />
        </>
    )
}

function CareerSuccess({ message }: { message: string }) {
    return (
        <div className="border-brand/40 shadow-ink-900/10 flex flex-col items-center justify-center rounded-2xl border bg-white p-10 text-center shadow-xl md:rounded-[28px]">
            <CircleCheckIcon className="text-brand-gold size-12" />
            <p className="text-ink-900 mt-4 text-lg font-semibold">{message}</p>
        </div>
    )
}

function toFormData(values: CareerInput) {
    const fd = new FormData()
    fd.append('ad', values.ad)
    fd.append('telefon', values.telefon)
    fd.append('email', values.email)
    fd.append('pozisyon', values.pozisyon)
    optionalFields.forEach(key => {
        if (values[key]) fd.append(key, values[key])
    })
    if (values.cv[0]) fd.append('cv', values.cv[0])
    if (values.portfolioFile?.[0]) {
        fd.append('portfolioFile', values.portfolioFile[0])
    }
    return fd
}
