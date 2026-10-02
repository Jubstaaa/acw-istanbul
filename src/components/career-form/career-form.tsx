'use client'

import { useState } from 'react'

import { useForm } from 'react-hook-form'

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
    faXmark,
} from '@fortawesome/free-solid-svg-icons'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLocale } from 'next-intl'

import { Turnstile } from '@/components/turnstile/turnstile'
import { FaIcon } from '@/components/ui/fa-icon'
import type { Locale } from '@/i18n/routing'
import { type CareerInput, makeCareerSchema } from '@/lib/career-schema'
import { cn } from '@/lib/utils'

const exactPositions = [
    'Grafiker',
    'Art Director',
    'Metin Yazarı',
    'Yapay Zeka Uzmanı',
    'Creative Director',
    'Sosyal Medya Uzmanı',
    'Video Editör',
    'Motion Designer',
    'Web Tasarımcı',
    'Google Ads Uzmanı',
    'Meta Ads Uzmanı',
]

const turkCities = [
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
    'Diğer / Uzaktan (Remote)',
]

interface CareerFormProps {
    onClose?: () => void
}

export function CareerForm({ onClose }: CareerFormProps) {
    const locale = useLocale() as Locale
    const isTr = locale === 'tr'

    const {
        formState: { errors, isSubmitSuccessful, isSubmitting },
        handleSubmit,
        register,
        setError,
    } = useForm<CareerInput>({
        resolver: zodResolver(makeCareerSchema(locale)),
    })

    const [cvFileName, setCvFileName] = useState('')
    const [portfolioFileName, setPortfolioFileName] = useState('')

    const cvReg = register('cv')
    const [turnstileToken, setTurnstileToken] = useState<string | null>(null)

    const onSubmit = async (values: CareerInput) => {
        const fd = new FormData()
        fd.append('ad', values.ad)
        fd.append('telefon', values.telefon)
        fd.append('email', values.email)
        fd.append('pozisyon', values.pozisyon)
        if (values.sehir) fd.append('sehir', values.sehir)
        if (values.maas) fd.append('maas', values.maas)
        if (values.not) fd.append('not', values.not)
        if (values.portfolioLink)
            fd.append('portfolioLink', values.portfolioLink)

        if (values.cv?.[0]) fd.append('cv', values.cv[0])
        if (values.portfolioFile?.[0])
            fd.append('portfolioFile', values.portfolioFile[0])

        if (turnstileToken) fd.append('turnstileToken', turnstileToken)
        const res = await fetch('/api/careers', { body: fd, method: 'POST' })
        if (!res.ok)
            setError('root', {
                message: isTr
                    ? 'Bir hata oluştu. Lütfen tekrar deneyin.'
                    : 'Something went wrong. Please try again.',
            })
    }

    if (isSubmitSuccessful && !errors.root) {
        return (
            <div className="relative flex flex-col items-center justify-center bg-white p-8 text-center md:p-14">
                {onClose && (
                    <button
                        aria-label="Close"
                        className="absolute top-6 right-6 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-black hover:text-white"
                        type="button"
                        onClick={onClose}>
                        <FaIcon className="size-5" icon={faXmark} />
                    </button>
                )}
                <FaIcon className="size-12 text-black" icon={faCircleCheck} />
                <p className="mt-4 text-lg font-semibold text-gray-900">
                    {isTr
                        ? 'Başvurunuz alındı. İlginiz için teşekkür ederiz.'
                        : 'Your application has been received. Thank you.'}
                </p>
            </div>
        )
    }

    const inputClass =
        'w-full rounded-xl border border-[#dbdcdc] bg-white px-4 py-3.5 text-[0.95rem] text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/10'

    return (
        <form
            className="relative mx-auto grid w-full gap-5 rounded-[25px] border border-[#dbdcdc] bg-white p-6 sm:grid-cols-2 md:m-10 md:max-w-[calc(100%-5rem)] md:p-12"
            onSubmit={handleSubmit(onSubmit)}>
            {/* Form İçindeki X (Kapatma) Butonu */}
            {onClose && (
                <button
                    aria-label="Close"
                    className="absolute top-6 right-6 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-black hover:text-white"
                    type="button"
                    onClick={onClose}>
                    <FaIcon className="size-5" icon={faXmark} />
                </button>
            )}

            {/* Başlık ve Açıklama Bölümü */}
            <div className="border-b border-gray-100 pr-12 pb-2 sm:col-span-2">
                <h2 className="text-2xl font-extrabold text-gray-900 md:text-3xl">
                    {isTr ? 'İnsan Kaynakları' : 'Human Resources'}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 md:text-base">
                    {isTr ? (
                        <>
                            ACW İstanbul ekibine katılmak için formu eksiksiz
                            doldurun, başvurmak
                            <br />
                            istediğiniz alanı seçin, CV’nizi ve portfolyonuzu
                            yükleyin. Çalışma modelimiz hibrittir.
                        </>
                    ) : (
                        'Fill out the form completely to join the ACW Istanbul team, select the area you want to apply for, and upload your CV and portfolio. Our working model is hybrid.'
                    )}
                </p>
            </div>

            {/* Adınız Soyadınız */}
            <Field
                error={errors.ad}
                icon={faUser}
                label={isTr ? 'Adınız Soyadınız' : 'Full Name'}>
                <input
                    className={inputClass}
                    placeholder={isTr ? 'Adınız Soyadınız' : 'Full Name'}
                    {...register('ad')}
                />
            </Field>

            {/* Telefon Numaranız */}
            <Field
                error={errors.telefon}
                icon={faPhone}
                label={isTr ? 'Telefon Numaranız' : 'Phone Number'}>
                <input
                    className={inputClass}
                    placeholder="0 (5XX) XXX XX XX"
                    type="tel"
                    {...register('telefon')}
                />
            </Field>

            {/* E-Posta Adresiniz */}
            <Field
                error={errors.email}
                icon={faEnvelope}
                label={isTr ? 'E-Posta Adresiniz' : 'Email Address'}>
                <input
                    className={inputClass}
                    placeholder="ornek@eposta.com"
                    type="email"
                    {...register('email')}
                />
            </Field>

            {/* Başvurmak İstediğiniz Pozisyon */}
            <Field
                error={errors.pozisyon}
                icon={faBriefcase}
                label={
                    isTr
                        ? 'Başvurmak İstediğiniz Pozisyon'
                        : 'Position Applied For'
                }>
                <div className="relative">
                    <select
                        defaultValue=""
                        className={cn(
                            inputClass,
                            'cursor-pointer appearance-none pr-10'
                        )}
                        {...register('pozisyon')}>
                        <option disabled value="">
                            {isTr
                                ? 'Pozisyon seçiniz...'
                                : 'Select position...'}
                        </option>
                        {exactPositions.map(pos => (
                            <option key={pos} value={pos}>
                                {pos}
                            </option>
                        ))}
                    </select>
                    <FaIcon
                        className="pointer-events-none absolute top-1/2 right-4 size-3.5 -translate-y-1/2 text-gray-400"
                        icon={faChevronDown}
                    />
                </div>
            </Field>

            {/* Hangi İlden Başvuruyorsunuz? */}
            <Field
                icon={faLocationDot}
                label={
                    isTr
                        ? 'Hangi İlden Başvuruyorsunuz?'
                        : 'Which city are you applying from?'
                }>
                <div className="relative">
                    <select
                        defaultValue=""
                        className={cn(
                            inputClass,
                            'cursor-pointer appearance-none pr-10'
                        )}
                        {...register('sehir')}>
                        <option disabled value="">
                            {isTr ? 'İl seçiniz...' : 'Select city...'}
                        </option>
                        {turkCities.map(city => (
                            <option key={city} value={city}>
                                {city}
                            </option>
                        ))}
                    </select>
                    <FaIcon
                        className="pointer-events-none absolute top-1/2 right-4 size-3.5 -translate-y-1/2 text-gray-400"
                        icon={faChevronDown}
                    />
                </div>
            </Field>

            {/* Maaş Beklentiniz */}
            <Field
                icon={faMoneyBillWave}
                label={isTr ? 'Maaş Beklentiniz' : 'Salary Expectation'}>
                <input
                    className={inputClass}
                    type="text"
                    placeholder={
                        isTr
                            ? 'Aylık net maaş beklentiniz'
                            : 'Monthly net salary expectation'
                    }
                    {...register('maas')}
                />
            </Field>

            {/* Kısa Not / Deneyim */}
            <Field
                className="sm:col-span-2"
                icon={faNoteSticky}
                label={isTr ? 'Kısa Not / Deneyim' : 'Short Note / Experience'}>
                <textarea
                    className={cn(inputClass, 'h-28 resize-none')}
                    placeholder={
                        isTr
                            ? 'Kendinizden, deneyimlerinizden ve neden ACW İstanbul’da çalışmak istediğinizden kısaca bahsedin...'
                            : 'Briefly mention yourself, your experience and why you want to work at ACW Istanbul...'
                    }
                    {...register('not')}
                />
            </Field>

            {/* 1. Zorunlu CV Yükle Alanı */}
            <div className="flex flex-col gap-2">
                <span className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                    <FaIcon
                        className="size-4 text-black"
                        icon={faFileArrowUp}
                    />
                    {isTr ? 'CV Yükle (Zorunlu)' : 'Upload CV (Required)'}
                </span>
                <label
                    className={cn(
                        'group flex h-full min-h-[140px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed bg-gray-50/50 p-6 text-center transition-colors hover:bg-black/5',
                        errors.cv
                            ? 'border-red-500 bg-red-50/10'
                            : 'border-ink-900/15'
                    )}>
                    <span className="mb-1 text-xs font-bold text-gray-900">
                        PDF
                    </span>
                    <span className="max-w-full truncate text-sm font-semibold text-gray-900">
                        {cvFileName
                            ? cvFileName
                            : isTr
                              ? 'Dosya Seç'
                              : 'Choose File'}
                    </span>
                    <span className="mt-1 text-[11px] text-gray-400">
                        {cvFileName
                            ? ''
                            : isTr
                              ? 'veya dosyayı buraya sürükleyin'
                              : 'or drag & drop here'}
                    </span>
                    <input
                        accept=".pdf,.doc,.docx,.odt"
                        className="sr-only"
                        type="file"
                        {...cvReg}
                        onChange={e => {
                            cvReg.onChange(e)
                            setCvFileName(e.target.files?.[0]?.name ?? '')
                        }}
                    />
                </label>
                {errors.cv && (
                    <span className="mt-1 text-xs font-bold text-red-600">
                        {errors.cv.message}
                    </span>
                )}
            </div>

            {/* 2. Portfolyo / Çalışma Dosyaları Yükle + Link Alanı */}
            <div className="flex flex-col gap-2">
                <span className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                    <FaIcon
                        className="size-4 text-black"
                        icon={faFileArrowUp}
                    />
                    {isTr
                        ? 'Portfolyo / Çalışma Dosyaları Yükle'
                        : 'Upload Portfolio / Work Files'}
                </span>
                <div className="border-ink-900/15 flex h-full flex-col justify-between rounded-xl border-2 border-dashed bg-gray-50/50 p-4 transition-colors hover:bg-black/5">
                    <label className="group flex cursor-pointer flex-col items-center justify-center border-b border-gray-200 pb-2 text-center">
                        <span className="mb-0.5 text-[11px] font-bold text-gray-900">
                            PDF, ZIP formatında
                        </span>
                        <span className="max-w-full truncate text-sm font-semibold text-gray-900">
                            {portfolioFileName
                                ? portfolioFileName
                                : isTr
                                  ? 'Dosya Seç'
                                  : 'Choose File'}
                        </span>
                        <span className="mt-0.5 text-[10px] text-gray-400">
                            {portfolioFileName
                                ? ''
                                : isTr
                                  ? 'veya dosyayı buraya sürükleyin'
                                  : 'or drag & drop here'}
                        </span>
                        <input
                            accept=".pdf,.zip,.rar"
                            className="sr-only"
                            type="file"
                            {...register('portfolioFile')}
                            onChange={e => {
                                setPortfolioFileName(
                                    e.target.files?.[0]?.name ?? ''
                                )
                            }}
                        />
                    </label>
                    <div className="pt-2 text-center">
                        <span className="mb-1 block text-[11px] text-gray-400">
                            veya
                        </span>
                        <div className="relative flex items-center">
                            <FaIcon
                                className="absolute left-3 size-3.5 text-gray-400"
                                icon={faLink}
                            />
                            <input
                                className="border-ink-900/15 w-full rounded-lg border bg-white py-2 pr-3 pl-9 text-xs text-gray-900 outline-none placeholder:text-gray-400 focus:border-black"
                                type="text"
                                placeholder={
                                    isTr
                                        ? 'Portfolyo Linki (Behance, Dribbble vb.)'
                                        : 'Portfolio Link (Behance, Dribbble etc.)'
                                }
                                {...register('portfolioLink')}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Form Alt Alanı (Turnstile & Simsiyah Gönder Butonu) */}
            <div className="pt-2 sm:col-span-2">
                <div className="mb-4 flex justify-center">
                    <Turnstile onVerify={setTurnstileToken} />
                </div>
                <button
                    className="inline-flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-black text-sm font-bold tracking-wide text-white uppercase shadow-lg transition-colors hover:bg-gray-800 disabled:opacity-60"
                    disabled={isSubmitting}
                    type="submit">
                    {isSubmitting
                        ? isTr
                            ? 'Gönderiliyor...'
                            : 'Sending...'
                        : isTr
                          ? 'BAŞVURUYU GÖNDER'
                          : 'SUBMIT APPLICATION'}
                    {!isSubmitting && (
                        <FaIcon
                            className="size-4 text-white"
                            icon={faPaperPlane}
                        />
                    )}
                </button>
                {errors.root && (
                    <p className="mt-3 text-center text-sm text-red-600">
                        {errors.root.message}
                    </p>
                )}
            </div>
        </form>
    )
}

interface FieldProps {
    children: React.ReactNode
    className?: string
    error?: { message?: string }
    icon?: IconDefinition
    label: string
}

function Field({ children, className, error, icon, label }: FieldProps) {
    return (
        <label className={cn('flex flex-col gap-2', className)}>
            <span className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                {icon && <FaIcon className="size-4 text-black" icon={icon} />}
                {label}
            </span>
            {children}
            {error && (
                <span className="text-xs text-red-600">{error.message}</span>
            )}
        </label>
    )
}
