'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

import ReactMarkdown from 'react-markdown'

import { useChat } from '@ai-sdk/react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, Send, Sparkles, X } from 'lucide-react'
import { useLocale } from 'next-intl'
import remarkGfm from 'remark-gfm'

import { Turnstile } from '@/components/turnstile/turnstile'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import {
    buildChatLinkPolicy,
    type ChatLinkPolicy,
    isSafeChatLink,
} from '@/lib/chat-links'
import type { ChatUIMessage } from '@/lib/chat.types'
import { cn } from '@/lib/utils'

import { copy as t } from './chat-widget.constants'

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
    const [turnstileToken, setTurnstileToken] = useState<string | null>(null)

    const startSession = (token: string | null) => {
        setTurnstileToken(token)
        if (!token) return
        fetch('/api/turnstile', {
            body: JSON.stringify({ token }),
            headers: { 'Content-Type': 'application/json' },
            method: 'POST',
        }).catch(() => {})
    }
    const [input, setInput] = useState('')
    const { error, messages, sendMessage, status } = useChat<ChatUIMessage>()
    const scrollRef = useRef<HTMLDivElement>(null)

    const busy = status === 'submitted' || status === 'streaming'

    // The chips arrive inside the reply they belong to, so they need no state of
    // their own and expire with the message as the conversation moves on.
    const followUps = useMemo(() => {
        const last = messages[messages.length - 1]
        if (last?.role !== 'assistant') return []
        return last.parts.flatMap(p =>
            p.type === 'data-suggestions' ? p.data.items : []
        )
    }, [messages])

    const chips = messages.length === 0 ? t.suggestions[locale] : followUps

    useEffect(() => {
        scrollRef.current?.scrollTo({
            behavior: 'smooth',
            top: scrollRef.current.scrollHeight,
        })
    }, [messages, open])

    const submit = (text: string) => {
        const value = text.trim()
        if (!value || busy) return
        sendMessage({ text: value }, { body: { locale, turnstileToken } })
        setInput('')
    }

    return (
        <>
            <button
                aria-label={t.title[locale]}
                className="bg-brand text-ink-900 hover:bg-brand-600 fixed right-5 bottom-[152px] z-[1200] grid size-14 place-items-center rounded-full shadow-lg transition-transform hover:scale-105"
                onClick={() => setOpen(v => !v)}>
                {open ? (
                    <X className="size-6" />
                ) : (
                    <MessageCircle className="size-6" />
                )}
            </button>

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
                            <span className="bg-brand text-ink-900 grid size-9 place-items-center rounded-full">
                                <Sparkles className="size-5" />
                            </span>
                            <div>
                                <div className="font-display text-sm font-bold">
                                    {t.title[locale]}
                                </div>
                                <div className="text-ink-400 text-xs">
                                    {t.subtitle[locale]}
                                </div>
                            </div>
                        </div>

                        <div
                            ref={scrollRef}
                            className="flex-1 space-y-4 overflow-y-auto p-4">
                            <Bubble role="assistant">
                                {t.welcome[locale]}
                            </Bubble>

                            <Turnstile onVerify={startSession} />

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
                                    {t.error[locale]}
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
                                placeholder={t.placeholder[locale]}
                                value={input}
                                onChange={e => setInput(e.target.value)}
                            />
                            <button
                                aria-label="Send"
                                className="bg-ink-900 hover:bg-ink-800 grid size-9 shrink-0 place-items-center rounded-full text-white transition-colors disabled:opacity-40"
                                disabled={!input.trim() || busy}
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
