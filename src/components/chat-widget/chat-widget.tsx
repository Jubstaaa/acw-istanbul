'use client'

import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { AnimatePresence } from 'framer-motion'
import { useLocale } from 'next-intl'
import Image from 'next/image'
import { useMemo, useState } from 'react'

import type { Locale } from '@/i18n/routing'

import { FaIcon } from '@/components/ui/fa-icon'
import { buildChatLinkPolicy } from '@/lib/chat/chat-links'
import { cn } from '@/lib/utils'

import assistantRobot from './assistant-robot.webp'
import { ChatPanel, copy } from './chat-panel'
import { useChatSession } from './use-chat-session'

export function ChatWidget({
    contactEmail,
    socialUrls,
}: {
    contactEmail: string
    socialUrls: string[]
}) {
    const locale = useLocale() as Locale
    const linkPolicy = useMemo(
        () => buildChatLinkPolicy(socialUrls, contactEmail),
        [socialUrls, contactEmail]
    )
    const [open, setOpen] = useState(false)
    const session = useChatSession(locale)
    const assistantLabel = locale === 'tr' ? 'ACW Asistan' : 'ACW Asistant'
    const assistantSubtitle =
        locale === 'tr' ? 'Sorunuz mu var?' : 'Have a question?'
    return (
        <>
            <style global jsx>{`
                @keyframes chatWidgetFloat {
                    0%,
                    100% {
                        transform: translateY(0);
                    }
                    50% {
                        transform: translateY(-7px);
                    }
                }
            `}</style>
            <div className="fixed right-5 bottom-[152px] z-[1200] flex flex-col items-end">
                {!open && (
                    <div className="animate-fade-in relative mr-1 mb-4 rounded-2xl border border-black/5 bg-white px-4 py-1.5 text-center shadow-[0_8px_24px_-6px_rgba(0,0,0,0.24)] transition-all duration-300 select-none">
                        <div className="text-[12px] font-extrabold tracking-wide text-gray-900">
                            {assistantLabel}
                        </div>
                        <div className="mt-0.5 text-[11px] font-medium text-gray-600">
                            {assistantSubtitle}
                        </div>
                        <span
                            aria-hidden="true"
                            className="absolute right-6 -bottom-[6px] size-3 translate-x-1/2 rotate-45 border-r border-b border-black/5 bg-white"
                        />
                    </div>
                )}
                <button
                    aria-label={copy.title[locale]}
                    className={cn(
                        'grid size-15 place-items-center rounded-full border border-black/10 bg-[#FFDE00] text-gray-900 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.3)] transition-transform hover:scale-105 hover:bg-[#e6c800]',
                        !open &&
                            'animate-[chatWidgetFloat_2.4s_ease-in-out_infinite]'
                    )}
                    onClick={() => {
                        setOpen(v => !v)
                    }}>
                    {open ? (
                        <FaIcon className="size-6" icon={faXmark} />
                    ) : (
                        <span className="animate-breathet size-14.2 grid place-items-center rounded-full bg-transparent shadow-sm">
                            <Image
                                alt="ACW Assistant"
                                className="h-14.1 w-14.1 object-contain"
                                sizes="57px"
                                src={assistantRobot}
                            />
                        </span>
                    )}
                </button>
            </div>
            <AnimatePresence>
                {open && (
                    <ChatPanel
                        linkPolicy={linkPolicy}
                        locale={locale}
                        session={session}
                    />
                )}
            </AnimatePresence>
        </>
    )
}
