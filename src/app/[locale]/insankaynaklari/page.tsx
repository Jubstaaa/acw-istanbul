import { CareerForm } from '@/components/career-form/career-form'

// Build aşamasında statik prerender ve useSearchParams hatalarını önlemek için dinamik yapıyoruz
export const dynamic = 'force-dynamic'

export default function InsanKaynaklariPage() {
    return (
        <main className="min-h-screen bg-white px-4 pt-28 pb-16 md:py-24">
            <div className="relative z-10 container mx-auto">
                {/* Doğrudan form bileşeni sayfa içinde tam boyutuyla açılır */}
                <CareerForm />
            </div>
        </main>
    )
}
