'use client'

import { useEffect, useRef, useState } from 'react'
import type { Locale } from '@/i18n/routing'
import { cn } from '@/lib/utils'

const MUSIC_OFF = 'acw-music-off'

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
        audio.preload = 'none'
        audioRef.current = audio

        // Respect the visitor's saved choice: if they turned music off before,
        // never auto-start it again (even after a refresh).
        const optedOut = () => localStorage.getItem(MUSIC_OFF) === '1'

        // Browsers only unlock audio on a real gesture (click/tap/key — NOT scroll),
        // so keep listening until a play() actually succeeds.
        const events = ['pointerdown', 'touchstart', 'keydown'] as const
        const remove = () => events.forEach((e) => window.removeEventListener(e, tryStart))
        function tryStart() {
            if (optedOut() || !audio.paused) {
                remove()
                return
            }
            audio
                .play()
                .then(() => {
                    setPlaying(true)
                    remove()
                })
                .catch(() => {})
        }

        if (!optedOut()) {
            events.forEach((e) => window.addEventListener(e, tryStart, { passive: true }))
        }

        return () => {
            remove()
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
            localStorage.setItem(MUSIC_OFF, '1')
        } else {
            localStorage.removeItem(MUSIC_OFF)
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
