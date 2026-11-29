import { faPaperPlane } from '@fortawesome/free-solid-svg-icons'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import type { Locale } from '@/i18n/routing'
import type { ChatLinkPolicy } from '@/lib/chat/chat-links'

import { Turnstile } from '@/components/turnstile/turnstile'
import { FaIcon } from '@/components/ui/fa-icon'

import type { useChatSession } from './use-chat-session'

import assistantRobot from './assistant-robot.webp'
import { Bubble, Dot, MarkdownMessage } from './chat-bubbles'

export const copy = {
    error: {
        en: 'The assistant is unavailable right now. Please try again later.',
        tr: 'Asistan şu an yanıt veremiyor. Lütfen daha sonra tekrar deneyin.',
    },
    placeholder: { en: 'Ask something…', tr: 'Bir şey sorun…' },
    subtitle: {
        en: 'Usually replies in seconds',
        tr: 'Genellikle birkaç saniyede yanıtlar',
    },
    suggestions: {
        en: [
            'What services do you offer?',
            'How can I get a quote?',
            'How do I contact you?',
        ],
        tr: [
            'Hangi hizmetleri sunuyorsunuz?',
            'Nasıl teklif alabilirim?',
            'Sizinle nasıl iletişime geçerim?',
        ],
    },
    title: { en: 'ACW Assistant', tr: 'ACW Asistan' },
    verifying: { en: 'Connecting…', tr: 'Bağlanıyor…' },
    welcome: {
        en: 'Hi! 👋 I’m the ACW İstanbul assistant. Ask me anything about our services, team, references or blog.',
        tr: 'Merhaba! 👋 ACW İstanbul asistanıyım. Hizmetlerimiz, ekibimiz, referanslarımız ya da blog içeriklerimiz hakkında dilediğinizi sorabilirsiniz.',
    },
}

export function ChatPanel({
    linkPolicy,
    locale,
    session,
}: {
    linkPolicy: ChatLinkPolicy
    locale: Locale
    session: ReturnType<typeof useChatSession>
}) {
    const {
        busy,
        challenge,
        error,
        followUps,
        messages,
        startSession,
        verified,
    } = session
    const [input, setInput] = useState('')
    const scrollRef = useRef<HTMLDivElement>(null)
    const chips = messages.length === 0 ? copy.suggestions[locale] : followUps

    useEffect(() => {
        scrollRef.current?.scrollTo({
            behavior: 'smooth',
            top: scrollRef.current.scrollHeight,
        })
    }, [messages, chips])

    const submit = (text: string) => {
        if (session.submit(text)) setInput('')
    }

    return (
        <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="border-ink-900/10 fixed right-5 bottom-[224px] z-[1200] flex h-[min(70vh,34rem)] w-[min(92vw,24rem)] flex-col overflow-hidden rounded-2xl border bg-white shadow-2xl"
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{
                duration: 0.25,
                ease: [0.16, 1, 0.3, 1],
            }}>
            <ChatHeader locale={locale} />

            <div
                className="flex-1 space-y-4 overflow-y-auto p-4"
                ref={scrollRef}>
                <Bubble speaker="assistant">{copy.welcome[locale]}</Bubble>

                <Turnstile key={challenge} onVerify={startSession} />

                {messages.map(m => (
                    <MessageBubble
                        key={m.id}
                        linkPolicy={linkPolicy}
                        message={m}
                    />
                ))}

                {busy && messages[messages.length - 1]?.role === 'user' && (
                    <Bubble speaker="assistant">
                        <span className="inline-flex gap-1">
                            <Dot /> <Dot d={0.15} /> <Dot d={0.3} />
                        </span>
                    </Bubble>
                )}

                {error && (
                    <Bubble speaker="assistant">{copy.error[locale]}</Bubble>
                )}

                {chips.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                        {chips.map(s => (
                            <button
                                className="border-ink-900/15 text-ink-700 hover:border-ink-900 hover:bg-paper rounded-full border px-3 py-1.5 text-xs transition-colors"
                                key={s}
                                onClick={() => {
                                    submit(s)
                                }}>
                                {s}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <ChatInput
                busy={busy}
                input={input}
                locale={locale}
                onChange={setInput}
                onSubmit={submit}
                verified={verified}
            />
        </motion.div>
    )
}

function ChatHeader({ locale }: { locale: Locale }) {
    return (
        <div className="bg-ink-950 flex items-center gap-3 p-4 text-white">
            <span className="grid size-10 place-items-center rounded-full bg-white shadow-sm ring-1 ring-black/5">
                <Image
                    alt="ACW Robot"
                    className="size-8 object-contain"
                    sizes="32px"
                    src={assistantRobot}
                />
            </span>

            <div>
                <div className="font-display text-sm font-bold">
                    {copy.title[locale]}
                </div>
                <div className="text-ink-400 text-xs">
                    {copy.subtitle[locale]}
                </div>
            </div>
        </div>
    )
}

function ChatInput({
    busy,
    input,
    locale,
    onChange,
    onSubmit,
    verified,
}: {
    busy: boolean
    input: string
    locale: Locale
    onChange: (value: string) => void
    onSubmit: (text: string) => void
    verified: boolean
}) {
    return (
        <form
            className="border-ink-900/10 flex items-center gap-2 border-t p-3"
            onSubmit={e => {
                e.preventDefault()
                onSubmit(input)
            }}>
            <input
                className="text-ink-900 placeholder:text-ink-400 flex-1 bg-transparent px-2 text-sm outline-none"
                onChange={e => {
                    onChange(e.target.value)
                }}
                placeholder={
                    (verified ? copy.placeholder : copy.verifying)[locale]
                }
                value={input}
            />
            <button
                aria-label="Send"
                className="bg-ink-900 hover:bg-ink-800 grid size-9 shrink-0 place-items-center rounded-full text-white transition-colors disabled:opacity-40"
                disabled={!input.trim() || busy || !verified}
                type="submit">
                <FaIcon className="size-4" icon={faPaperPlane} />
            </button>
        </form>
    )
}

function MessageBubble({
    linkPolicy,
    message,
}: {
    linkPolicy: ChatLinkPolicy
    message: ReturnType<typeof useChatSession>['messages'][number]
}) {
    const text = message.parts
        .filter(p => p.type === 'text')
        .map(p => (p as { text: string }).text)
        .join('')
    if (!text) return null
    const isUser = message.role === 'user'
    return (
        <Bubble speaker={isUser ? 'user' : 'assistant'}>
            {isUser ? (
                text
            ) : (
                <MarkdownMessage policy={linkPolicy} text={text} />
            )}
        </Bubble>
    )
}
