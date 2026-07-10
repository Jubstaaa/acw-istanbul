'use client'

import { useEffect, useRef, useState } from 'react'
import type { Locale } from '@/i18n/routing'
import { cn } from '@/lib/utils'

const MUSIC_OFF = 'acw-music-off'

// The Audio instance lives at module scope, not in component state, so it
// survives React remounts. Switching locale (/tr <-> /en) tears down and
// rebuilds the whole tree because <html> lives in [locale]/layout.tsx — if the
// audio were owned by the component it would be paused and recreated on every
// language change. A singleton keeps playback seamless across those remounts.
let sharedAudio: HTMLAudioElement | null = null

function getAudio() {
    if (typeof window === 'undefined') return null
    if (!sharedAudio) {
        sharedAudio = new Audio('/media/acwistanbul.mp3')
        sharedAudio.loop = true
        sharedAudio.volume = 0.5
        sharedAudio.preload = 'none'
    }
    return sharedAudio
}

export function MusicToggle({ locale, dark = false }: { locale: Locale; dark?: boolean }) {
    const audioRef = useRef<HTMLAudioElement | null>(null)
    const [playing, setPlaying] = useState(() => {
        const audio = getAudio()
        return audio ? !audio.paused : false
    })
    const label = playing
        ? locale === 'en'
            ? 'Pause music'
            : 'Müziği durdur'
        : locale === 'en'
          ? 'Play music'
          : 'Müziği çal'

    useEffect(() => {
        const audio = getAudio()
        if (!audio) return
        audioRef.current = audio

        // Keep the button in sync with the shared instance across remounts.
        const sync = () => setPlaying(!audio.paused)
        audio.addEventListener('play', sync)
        audio.addEventListener('pause', sync)
        sync()

        // Respect the visitor's saved choice: if they turned music off before,
        // never auto-start it again (even after a refresh).
        const optedOut = () => localStorage.getItem(MUSIC_OFF) === '1'

        // Browsers only unlock audio on a real gesture (click/tap/key — NOT scroll),
        // so keep listening until a play() actually succeeds.
        const events = ['pointerdown', 'touchstart', 'keydown'] as const
        const remove = () => events.forEach((e) => window.removeEventListener(e, tryStart))
        const tryStart = () => {
            if (optedOut() || !audio.paused) {
                remove()
                return
            }
            audio.play().then(remove).catch(() => {})
        }

        if (audio.paused && !optedOut()) {
            events.forEach((e) => window.addEventListener(e, tryStart, { passive: true }))
        }

        // Only detach listeners on unmount — never pause the shared audio, or
        // it would stop on every locale switch (the whole reason for this bug).
        return () => {
            remove()
            audio.removeEventListener('play', sync)
            audio.removeEventListener('pause', sync)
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
