import { faQuoteLeft, faQuoteRight } from '@fortawesome/free-solid-svg-icons'
import { getTranslations } from 'next-intl/server'

import { FaIcon } from '@/components/ui/fa-icon'

export async function PhilosophyQuote() {
    const t = await getTranslations('home')

    return (
        <section className="bg-dots py-[100px] text-center text-white">
            <div className="mx-auto max-w-[1000px] px-4">
                <h2 className="mx-auto table bg-[url('https://acw.fra1.cdn.digitaloceanspaces.com/static/assets/images/divider.webp')] bg-left bg-repeat-x pt-[15px] text-[32px] leading-[45px]">
                    {t('philosophyKicker')}
                </h2>
                <p className="mt-[15px] text-base leading-[26px]">
                    {t('philosophyLine')}{' '}
                    <span className="text-[#fd0]">
                        {t('philosophyLineAccent')}
                    </span>
                </p>
                <blockquote className="my-[15px] text-[32px] leading-[48px]">
                    <FaIcon
                        className="relative -top-[15px] mr-2 text-[1.2em]"
                        icon={faQuoteLeft}
                    />
                    {t('philosophyQuote')}
                    <FaIcon
                        className="relative -bottom-[20px] ml-2 text-[1.2em]"
                        icon={faQuoteRight}
                    />
                    <span className="block text-base leading-12">
                        {t('philosophyAuthor')}
                    </span>
                </blockquote>
            </div>
        </section>
    )
}
