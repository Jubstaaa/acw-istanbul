'use client'

import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'

import {
    faBriefcase,
    faChevronDown,
    faCircleCheck,
    faEnvelope,
    faFileArrowUp,
    faLink,
    faLocationDot,
    faMoneyBillWave,
    faNoteSticky,
    faPaperPlane,
    faPhone,
    faUser,
} from '@fortawesome/free-solid-svg-icons'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLocale, useTranslations } from 'next-intl'
import { useState } from 'react'
import { useForm, type UseFormRegisterReturn } from 'react-hook-form'

import type { Locale } from '@/i18n/routing'

import { Turnstile } from '@/components/turnstile/turnstile'
import { FaIcon } from '@/components/ui/fa-icon'
import { hrPositions } from '@/content/site-config'
import {
    acceptList,
    type CareerInput,
    CV_TYPES,
    makeCareerSchema,
    PORTFOLIO_TYPES,
    TURNSTILE_HEADER,
} from '@/lib/forms/career-schema'
import { cn } from '@/lib/utils'

const inputClass =
    'w-full rounded-xl border border-ink-900/15 bg-white px-4 py-3.5 text-[0.95rem] text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-brand focus:ring-4 focus:ring-brand/10'

const cities = [
    'Adana',
    'Adıyaman',
    'Afyonkarahisar',
    'Ağrı',
    'Aksaray',
    'Amasya',
    'Ankara',
    'Antalya',
    'Ardahan',
    'Artvin',
    'Aydın',
    'Balıkesir',
    'Bartın',
    'Batman',
    'Bayburt',
    'Bilecik',
    'Bingöl',
    'Bitlis',
    'Bolu',
    'Burdur',
    'Bursa',
    'Çanakkale',
    'Çankırı',
    'Çorum',
    'Denizli',
    'Diyarbakır',
    'Düzce',
    'Edirne',
    'Elazığ',
    'Erzincan',
    'Erzurum',
    'Eskişehir',
    'Gaziantep',
    'Giresun',
    'Gümüşhane',
    'Hakkari',
    'Hatay',
    'Iğdır',
    'Isparta',
    'İstanbul (Anadolu)',
    'İstanbul (Avrupa)',
    'İzmir',
    'Kahramanmaraş',
    'Karabük',
    'Karaman',
    'Kars',
    'Kastamonu',
    'Kayseri',
    'Kırıkkale',
    'Kırklareli',
    'Kırşehir',
    'Kilis',
    'Kocaeli',
    'Konya',
    'Kütahya',
    'Malatya',
    'Manisa',
    'Mardin',
    'Mersin',
    'Muğla',
    'Muş',
    'Nevşehir',
    'Niğde',
    'Ordu',
    'Osmaniye',
    'Rize',
    'Sakarya',
    'Samsun',
    'Siirt',
    'Sinop',
    'Sivas',
    'Şanlıurfa',
    'Şırnak',
    'Tekirdağ',
    'Tokat',
    'Trabzon',
    'Tunceli',
    'Uşak',
    'Van',
    'Yalova',
    'Yozgat',
    'Zonguldak',
]

const optionalFields = ['sehir', 'maas', 'not', 'portfolioLink'] as const

interface FieldProps {
    children: React.ReactNode
    className?: string | undefined
    error?: undefined | { message?: string | undefined }
    icon?: IconDefinition | undefined
    label: string
}

interface FileDropProps {
    accept: string
    children?: React.ReactNode | undefined
    error?: undefined | { message?: string }
    hint: string
    label: string
    registration: UseFormRegisterReturn
}

interface SelectProps extends UseFormRegisterReturn {
    children: React.ReactNode
    placeholder: string
}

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

    const [turnstileToken, setTurnstileToken] = useState<null | string>(null)
    const [turnstileResets, setTurnstileResets] = useState(0)

    const failSubmission = () => {
        setError('root', { message: t('error') })
        setTurnstileToken(null)
        setTurnstileResets(count => count + 1)
    }

    const onSubmit = async (values: CareerInput) => {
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
        let res: Response
        try {
            res = await fetch('/api/careers', {
                body: fd,
                headers: turnstileToken
                    ? { [TURNSTILE_HEADER]: turnstileToken }
                    : {},
                method: 'POST',
            })
        } catch {
            failSubmission()
            return
        }
        if (!res.ok) failSubmission()
    }

    if (isSubmitSuccessful && !errors.root) {
        return (
            <div className="border-brand/40 shadow-ink-900/10 flex flex-col items-center justify-center rounded-2xl border bg-white p-10 text-center shadow-xl md:rounded-[28px]">
                <FaIcon
                    className="text-brand-gold size-12"
                    icon={faCircleCheck}
                />
                <p className="text-ink-900 mt-4 text-lg font-semibold">
                    {t('success')}
                </p>
            </div>
        )
    }

    return (
        <form
            className="border-ink-900/10 grid gap-5 rounded-2xl border bg-white p-6 sm:grid-cols-2 md:rounded-[28px] md:p-10"
            onSubmit={e => {
                void handleSubmit(onSubmit)(e)
            }}>
            <Field error={errors.ad} icon={faUser} label={t('name')}>
                <input
                    className={inputClass}
                    placeholder={t('name')}
                    {...register('ad')}
                />
            </Field>
            <Field error={errors.telefon} icon={faPhone} label={t('phone')}>
                <input
                    className={inputClass}
                    placeholder="0 (5XX) XXX XX XX"
                    type="tel"
                    {...register('telefon')}
                />
            </Field>
            <Field error={errors.email} icon={faEnvelope} label={t('email')}>
                <input
                    className={inputClass}
                    placeholder="ornek@eposta.com"
                    type="email"
                    {...register('email')}
                />
            </Field>
            <Field
                error={errors.pozisyon}
                icon={faBriefcase}
                label={t('position')}>
                <Select placeholder={t('select')} {...register('pozisyon')}>
                    {hrPositions.map(p => (
                        <option key={p.value} value={p.value}>
                            {p.label[locale]}
                        </option>
                    ))}
                </Select>
            </Field>
            <Field error={errors.sehir} icon={faLocationDot} label={t('city')}>
                <Select placeholder={t('citySelect')} {...register('sehir')}>
                    {cities.map(city => (
                        <option key={city} value={city}>
                            {city}
                        </option>
                    ))}
                    <option value={t('cityOther')}>{t('cityOther')}</option>
                </Select>
            </Field>
            <Field
                error={errors.maas}
                icon={faMoneyBillWave}
                label={t('salary')}>
                <input
                    className={inputClass}
                    placeholder={t('salaryPlaceholder')}
                    {...register('maas')}
                />
            </Field>
            <Field
                className="sm:col-span-2"
                error={errors.not}
                icon={faNoteSticky}
                label={t('note')}>
                <textarea
                    className={cn(inputClass, 'h-28 resize-none')}
                    placeholder={t('notePlaceholder')}
                    {...register('not')}
                />
            </Field>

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
                    <FaIcon
                        className="text-ink-400 absolute left-3 size-3.5"
                        icon={faLink}
                    />
                    <input
                        className={cn(inputClass, 'py-2.5 pl-9 text-sm')}
                        placeholder={t('portfolioLink')}
                        type="url"
                        {...register('portfolioLink')}
                    />
                </div>
            </FileDrop>

            <div className="sm:col-span-2">
                <Turnstile
                    onVerify={setTurnstileToken}
                    resetKey={turnstileResets}
                />
                <button
                    className="bg-ink-900 hover:bg-ink-800 inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold tracking-wide text-white uppercase transition-colors disabled:opacity-60"
                    disabled={isSubmitting}
                    type="submit">
                    {isSubmitting ? t('sending') : t('submit')}
                    {!isSubmitting && (
                        <FaIcon className="size-4" icon={faPaperPlane} />
                    )}
                </button>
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

function Field({ children, className, error, icon, label }: FieldProps) {
    return (
        <label className={cn('flex flex-col gap-2', className)}>
            <FieldLabel icon={icon} label={label} />
            {children}
            {error && (
                <span className="text-xs text-red-600">{error.message}</span>
            )}
        </label>
    )
}

function FieldLabel({
    icon,
    label,
}: {
    icon?: IconDefinition | undefined
    label: string
}) {
    return (
        <span className="text-ink-800 flex items-center gap-2 text-sm font-medium">
            {icon && <FaIcon className="text-ink-900 size-4" icon={icon} />}
            {label}
        </span>
    )
}

function FileDrop({
    accept,
    children,
    error,
    hint,
    label,
    registration,
}: FileDropProps) {
    const t = useTranslations('careers')
    const [fileName, setFileName] = useState('')

    return (
        <div className="flex flex-col gap-2">
            <FieldLabel icon={faFileArrowUp} label={label} />
            <div
                className={cn(
                    'flex flex-1 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-5 text-center',
                    error ? 'border-red-500' : 'border-ink-900/15'
                )}>
                <label className="hover:bg-ink-900/5 flex w-full cursor-pointer flex-col items-center rounded-lg p-2 transition-colors">
                    <span className="text-ink-400 text-[11px] font-bold uppercase">
                        {hint}
                    </span>
                    <span className="text-ink-900 max-w-full truncate text-sm font-semibold">
                        {fileName || t('choose')}
                    </span>
                    {!fileName && (
                        <span className="text-ink-400 text-xs">
                            {t('noFile')}
                        </span>
                    )}
                    <input
                        accept={accept}
                        className="sr-only"
                        type="file"
                        {...registration}
                        onChange={e => {
                            void registration.onChange(e)
                            setFileName(e.target.files?.[0]?.name ?? '')
                        }}
                    />
                </label>
                {children}
            </div>
            {error && (
                <span className="text-xs text-red-600">{error.message}</span>
            )}
        </div>
    )
}

function Select({ children, placeholder, ...registration }: SelectProps) {
    return (
        <div className="relative">
            <select
                className={cn(
                    inputClass,
                    'cursor-pointer appearance-none pr-10'
                )}
                defaultValue=""
                {...registration}>
                <option disabled value="">
                    {placeholder}
                </option>
                {children}
            </select>
            <FaIcon
                className="text-ink-400 pointer-events-none absolute top-1/2 right-4 size-3.5 -translate-y-1/2"
                icon={faChevronDown}
            />
        </div>
    )
}
