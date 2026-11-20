import { Button } from '@/components/ui/button'

export function ClosingCta({ isTr }: { isTr: boolean }) {
    return (
        <section className="w-full border-t border-gray-100 bg-white px-6 py-6 font-sans text-gray-900 md:px-16">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 lg:flex-row">
                <div className="flex w-full flex-col items-start gap-6 md:flex-row md:items-center lg:w-auto">
                    <div className="flex items-center space-x-5">
                        <div className="h-16 w-1.5 shrink-0 bg-[#FFDE00]"></div>
                        <h3 className="text-2xl leading-tight font-extrabold tracking-tight text-gray-900 md:text-3xl">
                            {isTr
                                ? 'Markanızı birlikte'
                                : 'Let us take your brand'}
                            <br />
                            {isTr
                                ? 'daha ileri taşıyalım.'
                                : 'further together.'}
                        </h3>
                    </div>

                    <div className="mx-4 hidden h-14 w-[1px] bg-gray-200 xl:block"></div>

                    <p className="max-w-xs text-xs leading-relaxed text-gray-600 md:text-sm">
                        {isTr
                            ? 'Yaratıcı ve etkili tasarımlar ile markanızı en iyi şekilde yansıtmanıza yardımcı olalım.'
                            : 'Let us help you reflect your brand in the best way with creative and effective designs.'}
                    </p>
                </div>

                <div className="flex w-full flex-col items-start justify-end gap-8 sm:flex-row sm:items-center lg:w-auto">
                    <Button
                        className="w-full cursor-pointer rounded-none bg-[#FFDE00] px-8 py-4 text-center text-sm font-bold text-black shadow-sm transition-all hover:bg-[#e6c800] sm:w-auto"
                        data-modal="teklif-al">
                        {isTr ? 'Teklif Al' : 'Get a Quote'}
                    </Button>

                    <div className="flex flex-col items-start gap-4 text-sm text-gray-900 sm:flex-row sm:items-center sm:gap-6 lg:flex-col xl:flex-row">
                        <div className="flex items-center space-x-2">
                            <span className="font-bold text-black">T.</span>
                            <a
                                className="font-medium text-gray-700 hover:underline"
                                href="tel:+902122160119">
                                +90 212 216 0119
                            </a>
                        </div>

                        <div className="flex items-center space-x-2">
                            <span className="font-bold text-black">M.</span>
                            <a
                                className="font-medium text-gray-700 hover:underline"
                                href="mailto:acw@acwistanbul.com">
                                acw@acwistanbul.com
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
