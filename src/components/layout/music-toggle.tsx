'use client'

import { useEffect, useRef, useState } from 'react'
import type { Locale } from '@/i18n/routing'
import { cn } from '@/lib/utils'

export function MusicToggle({ locale, dark = false }: { locale: Locale; dark?: boolean }) {
    const audioRef = useRef<HTMLAudioElement | null>(null)
    const [playing, setPlaying] = useState(false)
    const label = playing
        ? locale === 'en'
            ? 'Pause music'
            : 'Müziği durdur'
        : locale === 'en'
          ? 'Play music'
          : 'Müziği çal'

    useEffect(() => {
        const audio = new Audio('/media/acwistanbul.mp3')
        audio.loop = true
        audio.volume = 0.5
        audioRef.current = audio

        const start = () => {
            audio
                .play()
                .then(() => setPlaying(true))
                .catch(() => setPlaying(false))
        }

        // Try to start immediately; browsers usually block audio autoplay,
        // so fall back to starting on the visitor's first interaction.
        start()
        const onFirstInteract = () => {
            if (audio.paused) start()
            cleanup()
        }
        const cleanup = () => {
            window.removeEventListener('pointerdown', onFirstInteract)
            window.removeEventListener('keydown', onFirstInteract)
            window.removeEventListener('scroll', onFirstInteract)
        }
        window.addEventListener('pointerdown', onFirstInteract, { once: true })
        window.addEventListener('keydown', onFirstInteract, { once: true })
        window.addEventListener('scroll', onFirstInteract, { once: true, passive: true })

        return () => {
            cleanup()
            audio.pause()
            audioRef.current = null
        }
    }, [])

    const toggle = () => {
        const audio = audioRef.current
        if (!audio) return
        if (playing) {
            audio.pause()
            setPlaying(false)
        } else {
            audio
                .play()
                .then(() => setPlaying(true))
                .catch(() => setPlaying(false))
        }
    }

    return (
        <button
            onClick={toggle}
            aria-label={label}
            aria-pressed={playing}
            title={label}
            className={cn(
                'flex h-9 items-end gap-[3px] rounded-full px-3 py-2 transition-colors',
                dark ? 'hover:bg-white/10' : 'hover:bg-ink-900/5'
            )}
        >
            {[0, 1, 2, 3].map((n) => (
                <span
                    key={n}
                    className={cn(
                        'w-[3px] rounded-full',
                        dark ? 'bg-white' : 'bg-ink-900',
                        playing ? 'animate-eq' : 'h-1.5'
                    )}
                    style={playing ? { animationDelay: `${n * 0.15}s` } : undefined}
                />
            ))}
        </button>
    )
}
