import Image from 'next/image'
import { getReferenceLogos } from '@/lib/references'

export function ReferenceMarquee() {
    const logos = getReferenceLogos().slice(0, 30)
    const row = [...logos, ...logos]

    return (
        <div className="relative flex overflow-hidden border-y border-ink-900/10 bg-white py-12 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
            <div className="flex shrink-0 animate-marquee items-center gap-20 pr-20">
                {row.map((logo, i) => (
                    <div key={`${logo.name}-${i}`} className="relative h-24 w-56 shrink-0">
                        <Image
                            src={logo.src}
                            alt={logo.name}
                            fill
                            sizes="160px"
                            className="object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}
