'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'

interface Stat {
    value: number
    suffix: string
    key: 'statsClients' | 'statsProjects' | 'statsYears' | 'statsTeam'
}

const stats: Stat[] = [
    { value: 250, suffix: '+', key: 'statsClients' },
    { value: 1200, suffix: '+', key: 'statsProjects' },
    { value: 25, suffix: '', key: 'statsYears' },
    { value: 18, suffix: '', key: 'statsTeam' },
]

function Counter({ target, suffix }: { target: number; suffix: string }) {
    const ref = useRef<HTMLSpanElement>(null)
    const inView = useInView(ref, { once: true, margin: '-60px' })
    const [n, setN] = useState(0)

    useEffect(() => {
        if (!inView) return
        let raf = 0
        const start = performance.now()
        const dur = 1400
        const tick = (now: number) => {
            const p = Math.min(1, (now - start) / dur)
            const eased = 1 - Math.pow(1 - p, 3)
            setN(Math.round(target * eased))
            if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [inView, target])

    return (
        <span ref={ref}>
            {n.toLocaleString('tr-TR')}
            {suffix}
        </span>
    )
}

export function Stats() {
    const t = useTranslations('home')
    return (
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s) => (
                <div key={s.key} className="text-center lg:text-left">
                    <div className="font-display text-ink-900 text-5xl font-bold md:text-6xl">
                        <Counter target={s.value} suffix={s.suffix} />
                    </div>
                    <div className="text-ink-600 mt-2 text-sm font-medium tracking-wider uppercase">
                        {t(s.key)}
                    </div>
                </div>
            ))}
        </div>
    )
}
