import { QuoteIcon } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

export async function PhilosophyQuote() {
    const t = await getTranslations('home')

    return (
        <section className="bg-dots py-[100px] text-center text-white">
            <div className="mx-auto max-w-[1000px] px-4">
                <h2 className="mx-auto table bg-[url('/assets/images/divider.webp')] bg-left bg-repeat-x pt-[15px] text-[32px] leading-[45px]">
                    {t('philosophyKicker')}
                </h2>
                <p className="mt-[15px] text-base leading-[26px]">
                    {t('philosophyLine')}{' '}
                    <span className="text-[#fd0]">
                        {t('philosophyLineAccent')}
                    </span>
                </p>
                <blockquote className="my-[15px] text-[32px] leading-[48px]">
                    <QuoteIcon className="relative -top-[15px] mr-2 inline size-[1.2em] rotate-180" />
                    {t('philosophyQuote')}
                    <QuoteIcon className="relative -bottom-[20px] ml-2 inline size-[1.2em]" />
                    <span className="block text-base leading-12">
                        {t('philosophyAuthor')}
                    </span>
                </blockquote>
            </div>
        </section>
    )
}
