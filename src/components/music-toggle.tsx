'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

const MUSIC_OFF = 'acw-music-off'

let sharedAudio: HTMLAudioElement | null = null

export function MusicToggle() {
    const t = useTranslations('common')
    const audioRef = useRef<HTMLAudioElement | null>(null)
    const [playing, setPlaying] = useState(() => {
        const audio = getAudio()
        return audio ? !audio.paused : false
    })
    const label = playing ? t('pauseMusic') : t('playMusic')

    useEffect(() => {
        if (window.matchMedia('(max-width: 767px)').matches) return
        const audio = getAudio()
        if (!audio) return
        audioRef.current = audio

        const sync = () => {
            setPlaying(!audio.paused)
        }
        audio.addEventListener('play', sync)
        audio.addEventListener('pause', sync)
        sync()

        const optedOut = () => localStorage.getItem(MUSIC_OFF) === '1'

        const events = ['pointerdown', 'touchstart', 'keydown'] as const
        const remove = () => {
            events.forEach(e => {
                window.removeEventListener(e, tryStart)
            })
        }
        const tryStart = () => {
            if (optedOut() || !audio.paused) {
                remove()
                return
            }
            audio
                .play()
                .then(remove)
                .catch(() => {})
        }

        if (audio.paused && !optedOut()) {
            events.forEach(e => {
                window.addEventListener(e, tryStart, { passive: true })
            })
        }

        return () => {
            remove()
            audio.removeEventListener('play', sync)
            audio.removeEventListener('pause', sync)
            audio.pause()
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
                .then(() => {
                    setPlaying(true)
                })
                .catch(() => {
                    setPlaying(false)
                })
        }
    }

    return (
        <button
            aria-label={label}
            aria-pressed={playing}
            className="flex h-[30px] w-[26px] items-end justify-between"
            onClick={toggle}
            title={label}>
            {[0, 1, 2, 3].map(n => (
                <span
                    className={cn(
                        'w-[2px] bg-white',
                        playing ? 'animate-eq' : 'h-[3px]'
                    )}
                    key={n}
                    style={
                        playing ? { animationDelay: `${n * 0.15}s` } : undefined
                    }
                />
            ))}
        </button>
    )
}

function getAudio() {
    if (typeof window === 'undefined') return null
    if (!sharedAudio) {
        sharedAudio = new Audio(
            'https://acw.fra1.cdn.digitaloceanspaces.com/static/media/acwistanbul.mp3'
        )
        sharedAudio.loop = true
        sharedAudio.volume = 0.5
        sharedAudio.preload = 'none'
    }
    return sharedAudio
}
