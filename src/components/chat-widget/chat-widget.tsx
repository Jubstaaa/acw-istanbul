'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

import ReactMarkdown from 'react-markdown'

import Image from 'next/image'

import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import { AnimatePresence, motion } from 'framer-motion'
import { Send, X } from 'lucide-react'
import { useLocale } from 'next-intl'
import remarkGfm from 'remark-gfm'

import { Turnstile } from '@/components/turnstile/turnstile'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import {
    buildChatLinkPolicy,
    type ChatLinkPolicy,
    isSafeChatLink,
} from '@/lib/chat/chat-links'
import type { ChatUIMessage } from '@/lib/chat/chat.types'
import { cn } from '@/lib/utils'

import assistantRobot from './assistant-robot.webp'

const copy = {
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

function MarkdownMessage({
    policy,
    text,
}: {
    policy: ChatLinkPolicy
    text: string
}) {
    return (
        <div className="[&_a]:text-ink-900 [&_pre]:bg-ink-900/5 space-y-2 [&_a]:font-semibold [&_a]:underline [&_li]:ml-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:p-2 [&_pre]:text-xs [&_pre]:break-words [&_pre]:whitespace-pre-wrap [&_strong]:font-bold [&_ul]:list-disc [&_ul]:pl-5">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    a: ({ children, href }) => {
                        if (!isSafeChatLink(href, policy))
                            return <>{children}</>
                        const url = href as string
                        if (url.startsWith('/')) {
                            return <Link href={url}>{children}</Link>
                        }
                        return (
                            <a
                                href={url}
                                rel="noopener noreferrer"
                                target="_blank">
                                {children}
                            </a>
                        )
                    },
                }}>
                {text}
            </ReactMarkdown>
        </div>
    )
}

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
    const [verified, setVerified] = useState(
        !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
    )

    const startSession = (token: string | null) => {
        if (!token) return
        fetch('/api/turnstile', {
            body: JSON.stringify({ token }),
            headers: { 'Content-Type': 'application/json' },
            method: 'POST',
        })
            .then(res => {
                if (res.ok) setVerified(true)
            })
            .catch(() => {})
    }
    // The session cookie lives two hours; once it lapses the server answers 403,
    // and remounting Turnstile fetches a fresh token instead of leaving the
    // widget stuck on an error until the page is reloaded.
    const [challenge, setChallenge] = useState(0)
    const [transport] = useState(
        () =>
            new DefaultChatTransport<ChatUIMessage>({
                fetch: async (input, init) => {
                    const res = await fetch(input, init)
                    if (res.status === 403) {
                        setVerified(false)
                        setChallenge(n => n + 1)
                    }
                    return res
                },
            })
    )
    const [input, setInput] = useState('')
    const { error, messages, sendMessage, status } = useChat<ChatUIMessage>({
        transport,
    })
    const scrollRef = useRef<HTMLDivElement>(null)

    const busy = status === 'submitted' || status === 'streaming'
    const followUps = useMemo(() => {
        const last = messages[messages.length - 1]
        if (last?.role !== 'assistant') return []
        return last.parts.flatMap(p =>
            p.type === 'data-suggestions' ? p.data.items : []
        )
    }, [messages])
    const chips = messages.length === 0 ? copy.suggestions[locale] : followUps

    useEffect(() => {
        scrollRef.current?.scrollTo({
            behavior: 'smooth',
            top: scrollRef.current.scrollHeight,
        })
    }, [messages, chips, open])

    const submit = (text: string) => {
        const value = text.trim()
        if (!value || busy || !verified) return
        sendMessage({ text: value }, { body: { locale } })
        setInput('')
    }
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
                {/* Sohbet kapalıyken balon biçimli tanıtım etiketi */}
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
                    onClick={() => setOpen(v => !v)}>
                    {open ? (
                        <X className="size-6" />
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
                    <motion.div
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="border-ink-900/10 fixed right-5 bottom-[224px] z-[1200] flex h-[min(70vh,34rem)] w-[min(92vw,24rem)] flex-col overflow-hidden rounded-2xl border bg-white shadow-2xl"
                        exit={{ opacity: 0, scale: 0.96, y: 20 }}
                        initial={{ opacity: 0, scale: 0.96, y: 20 }}
                        transition={{
                            duration: 0.25,
                            ease: [0.16, 1, 0.3, 1],
                        }}>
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

                        <div
                            ref={scrollRef}
                            className="flex-1 space-y-4 overflow-y-auto p-4">
                            <Bubble role="assistant">
                                {copy.welcome[locale]}
                            </Bubble>

                            <Turnstile
                                key={challenge}
                                onVerify={startSession}
                            />

                            {messages.map(m => {
                                const text = m.parts
                                    .filter(p => p.type === 'text')
                                    .map(p => (p as { text: string }).text)
                                    .join('')
                                if (!text) return null
                                const isUser = m.role === 'user'
                                return (
                                    <Bubble
                                        key={m.id}
                                        role={isUser ? 'user' : 'assistant'}>
                                        {isUser ? (
                                            text
                                        ) : (
                                            <MarkdownMessage
                                                policy={linkPolicy}
                                                text={text}
                                            />
                                        )}
                                    </Bubble>
                                )
                            })}

                            {busy &&
                                messages[messages.length - 1]?.role ===
                                    'user' && (
                                    <Bubble role="assistant">
                                        <span className="inline-flex gap-1">
                                            <Dot /> <Dot d={0.15} />{' '}
                                            <Dot d={0.3} />
                                        </span>
                                    </Bubble>
                                )}

                            {error && (
                                <Bubble role="assistant">
                                    {copy.error[locale]}
                                </Bubble>
                            )}

                            {chips.length > 0 && (
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {chips.map(s => (
                                        <button
                                            key={s}
                                            className="border-ink-900/15 text-ink-700 hover:border-ink-900 hover:bg-paper rounded-full border px-3 py-1.5 text-xs transition-colors"
                                            onClick={() => submit(s)}>
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <form
                            className="border-ink-900/10 flex items-center gap-2 border-t p-3"
                            onSubmit={e => {
                                e.preventDefault()
                                submit(input)
                            }}>
                            <input
                                className="text-ink-900 placeholder:text-ink-400 flex-1 bg-transparent px-2 text-sm outline-none"
                                value={input}
                                placeholder={
                                    (verified
                                        ? copy.placeholder
                                        : copy.verifying)[locale]
                                }
                                onChange={e => setInput(e.target.value)}
                            />
                            <button
                                aria-label="Send"
                                className="bg-ink-900 hover:bg-ink-800 grid size-9 shrink-0 place-items-center rounded-full text-white transition-colors disabled:opacity-40"
                                disabled={!input.trim() || busy || !verified}
                                type="submit">
                                <Send className="size-4" />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

function Bubble({
    children,
    role,
}: {
    children: React.ReactNode
    role: 'user' | 'assistant'
}) {
    return (
        <div
            className={cn(
                'flex',
                role === 'user' ? 'justify-end' : 'justify-start'
            )}>
            <div
                className={cn(
                    'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed [overflow-wrap:anywhere] break-words whitespace-pre-wrap',
                    role === 'user'
                        ? 'bg-ink-900 text-white'
                        : 'bg-paper-200 text-ink-800'
                )}>
                {children}
            </div>
        </div>
    )
}

function Dot({ d = 0 }: { d?: number }) {
    return (
        <span
            className="bg-ink-400 inline-block size-1.5 animate-bounce rounded-full"
            style={{ animationDelay: `${d}s` }}
        />
    )
}
