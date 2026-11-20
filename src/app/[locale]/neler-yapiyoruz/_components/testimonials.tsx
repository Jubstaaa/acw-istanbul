import { FEATURED_BRANDS } from './featured-brands'
import { TestimonialsCarousel } from './testimonials-carousel'

export function Testimonials({ isTr }: { isTr: boolean }) {
    return (
        <TestimonialsCarousel
            isTr={isTr}
            items={FEATURED_BRANDS}
            heading={
                <>
                    <span className="mb-1 text-xs font-bold tracking-[0.2em] text-[#FFB800] uppercase">
                        {isTr ? 'MÜŞTERİ YORUMLARI' : 'TESTIMONIALS'}
                    </span>
                    <h2 className="text-3xl font-extrabold tracking-tight text-[#111111] md:text-4xl">
                        {isTr
                            ? 'Birlikte Çalıştığımız Markalar Ne Diyor?'
                            : 'What Our Partner Brands Say?'}
                    </h2>
                </>
            }
        />
    )
}
