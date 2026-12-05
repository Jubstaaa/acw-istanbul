import { useTranslations } from 'next-intl'
import Image from 'next/image'

import { QuoteMark } from '@/components/service-page/quote-mark'
import { iconUrl } from '@/components/service-page/service-media'

export function GraphicIntro() {
    const t = useTranslations('GraphicDesign')

    return (
        <>
            <section className="bg-[#F2F4F5] px-6 py-20 text-gray-900 md:px-16">
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
                    <div className="flex flex-col justify-center space-y-4 lg:col-span-7">
                        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
                            {t('importance.mainTitle')}
                        </h2>
                        <p className="text-sm leading-relaxed text-gray-600 md:text-base">
                            {t('importance.mainDesc')}
                        </p>

                        <h3 className="pt-4 text-2xl font-bold text-gray-900 md:text-3xl">
                            {t('importance.subTitle')}
                        </h3>
                        <p className="text-sm leading-relaxed text-gray-600 md:text-base">
                            {t('importance.subDesc')}
                        </p>
                    </div>

                    <div className="flex flex-col justify-center space-y-4 lg:col-span-5 lg:border-l lg:border-gray-300 lg:pl-12">
                        <div>
                            <QuoteMark className="h-12 w-14 fill-current text-[#E2EA2B]" />
                        </div>

                        <blockquote className="max-w-md text-xl leading-snug font-normal text-gray-800 md:text-2xl">
                            {t('importance.quote')}
                        </blockquote>
                    </div>
                </div>
            </section>

            <section className="bg-white px-6 py-20 text-gray-900 md:px-16">
                <div className="mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 gap-x-16 gap-y-8 lg:grid-cols-2">
                        <div className="space-y-6">
                            <h2 className="text-3xl leading-tight font-extrabold text-gray-900 md:text-5xl">
                                {t('future.title')}
                            </h2>

                            <FutureCard card={1} icon={1} />
                        </div>

                        <div className="flex flex-col gap-6">
                            <FutureCard card={2} icon={3} />
                            <FutureCard card={4} icon={4} />
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-x-16 gap-y-6 lg:grid-cols-2">
                        <FutureCard card={3} icon={2} />
                        <FutureCard card={5} icon={5} />
                    </div>
                </div>
            </section>
        </>
    )
}

function FutureCard({ card, icon }: { card: number; icon: number }) {
    const t = useTranslations('GraphicDesign')

    return (
        <div className="flex items-start space-x-5">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-[#F4F6F8] p-2.5 sm:h-[85px] sm:w-[85px]">
                <Image
                    alt=""
                    className="h-full w-full object-contain"
                    height={85}
                    sizes="85px"
                    src={iconUrl(2, icon)}
                    width={85}
                />
            </div>

            <div className="space-y-1.5">
                <h4 className="text-lg font-bold text-gray-900 md:text-xl">
                    {t(`future.card${card}Title`)}
                </h4>
                <p className="text-xs leading-relaxed text-gray-600 md:text-sm">
                    {t(`future.card${card}Desc`)}
                </p>
            </div>
        </div>
    )
}
