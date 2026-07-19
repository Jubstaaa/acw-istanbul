'use client'

import { useEffect, useRef, useState } from 'react'
import { useChat } from '@ai-sdk/react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, Send, X, Sparkles } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { cn } from '@/lib/utils'

function MarkdownMessage({ text }: { text: string }) {
    return (
        <div className="space-y-2 [&_a]:font-semibold [&_a]:text-ink-900 [&_a]:underline [&_li]:ml-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_strong]:font-bold [&_ul]:list-disc [&_ul]:pl-5">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    a: ({ href, children }) => {
                        const url = href ?? '#'
                        if (url.startsWith('/')) {
                            return <Link href={url}>{children}</Link>
                        }
                        return (
                            <a href={url} target="_blank" rel="noopener noreferrer">
                                {children}
                            </a>
                        )
                    },
                }}
            >
                {text}
            </ReactMarkdown>
        </div>
    )
}

const t = {
    title: { tr: 'ACW Asistan', en: 'ACW Assistant' },
    subtitle: { tr: 'Genellikle birkaç saniyede yanıtlar', en: 'Usually replies in seconds' },
    welcome: {
        tr: 'Merhaba! 👋 ACW İstanbul asistanıyım. Hizmetlerimiz, ekibimiz, referanslarımız ya da blog içeriklerimiz hakkında dilediğinizi sorabilirsiniz.',
        en: 'Hi! 👋 I’m the ACW İstanbul assistant. Ask me anything about our services, team, references or blog.',
    },
    placeholder: { tr: 'Bir şey sorun…', en: 'Ask something…' },
    error: {
        tr: 'Asistan şu an yanıt veremiyor. Lütfen daha sonra tekrar deneyin.',
        en: 'The assistant is unavailable right now. Please try again later.',
    },
    suggestions: {
        tr: ['Hangi hizmetleri sunuyorsunuz?', 'Nasıl teklif alabilirim?', 'Sizinle nasıl iletişime geçerim?'],
        en: ['What services do you offer?', 'How can I get a quote?', 'How do I contact you?'],
    },
}

export function ChatWidget({ locale }: { locale: Locale }) {
    const [open, setOpen] = useState(false)
    const [input, setInput] = useState('')
    const { messages, sendMessage, status, error } = useChat()
    const scrollRef = useRef<HTMLDivElement>(null)

    const busy = status === 'submitted' || status === 'streaming'

    useEffect(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
    }, [messages, open])

    const submit = (text: string) => {
        const value = text.trim()
        if (!value || busy) return
        sendMessage({ text: value })
        setInput('')
    }

    return (
        <>
            <button
                onClick={() => setOpen((v) => !v)}
                aria-label={t.title[locale]}
                className="bg-brand text-ink-900 hover:bg-brand-600 fixed right-5 bottom-20 z-40 grid size-14 place-items-center rounded-full shadow-lg transition-transform hover:scale-105"
            >
                {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.96 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="border-ink-900/10 fixed right-5 bottom-[152px] z-40 flex h-[min(70vh,34rem)] w-[min(92vw,24rem)] flex-col overflow-hidden rounded-2xl border bg-white shadow-2xl"
                    >
                        <div className="bg-ink-950 flex items-center gap-3 p-4 text-white">
                            <span className="bg-brand text-ink-900 grid size-9 place-items-center rounded-full">
                                <Sparkles className="size-5" />
                            </span>
                            <div>
                                <div className="font-display text-sm font-bold">{t.title[locale]}</div>
                                <div className="text-ink-400 text-xs">{t.subtitle[locale]}</div>
                            </div>
                        </div>

                        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
                            <Bubble role="assistant">{t.welcome[locale]}</Bubble>

                            {messages.map((m) => {
                                const text = m.parts
                                    .filter((p) => p.type === 'text')
                                    .map((p) => (p as { text: string }).text)
                                    .join('')
                                if (!text) return null
                                const isUser = m.role === 'user'
                                return (
                                    <Bubble key={m.id} role={isUser ? 'user' : 'assistant'}>
                                        {isUser ? text : <MarkdownMessage text={text} />}
                                    </Bubble>
                                )
                            })}

                            {busy && messages[messages.length - 1]?.role === 'user' && (
                                <Bubble role="assistant">
                                    <span className="inline-flex gap-1">
                                        <Dot /> <Dot d={0.15} /> <Dot d={0.3} />
                                    </span>
                                </Bubble>
                            )}

                            {error && <Bubble role="assistant">{t.error[locale]}</Bubble>}

                            {messages.length === 0 && (
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {t.suggestions[locale].map((s) => (
                                        <button
                                            key={s}
                                            onClick={() => submit(s)}
                                            className="border-ink-900/15 text-ink-700 hover:border-ink-900 hover:bg-paper rounded-full border px-3 py-1.5 text-xs transition-colors"
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault()
                                submit(input)
                            }}
                            className="border-ink-900/10 flex items-center gap-2 border-t p-3"
                        >
                            <input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder={t.placeholder[locale]}
                                className="text-ink-900 placeholder:text-ink-400 flex-1 bg-transparent px-2 text-sm outline-none"
                            />
                            <button
                                type="submit"
                                disabled={!input.trim() || busy}
                                aria-label="Send"
                                className="bg-ink-900 hover:bg-ink-800 grid size-9 shrink-0 place-items-center rounded-full text-white transition-colors disabled:opacity-40"
                            >
                                <Send className="size-4" />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

function Bubble({ role, children }: { role: 'user' | 'assistant'; children: React.ReactNode }) {
    return (
        <div className={cn('flex', role === 'user' ? 'justify-end' : 'justify-start')}>
            <div
                className={cn(
                    'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap',
                    role === 'user' ? 'bg-ink-900 text-white' : 'bg-paper-200 text-ink-800'
                )}
            >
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
