import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import { Link } from '@/i18n/navigation'
import { type ChatLinkPolicy, isSafeChatLink } from '@/lib/chat/chat-links'
import { cn } from '@/lib/utils'

export function Bubble({
    children,
    speaker,
}: {
    children: React.ReactNode
    speaker: 'assistant' | 'user'
}) {
    return (
        <div
            className={cn(
                'flex',
                speaker === 'user' ? 'justify-end' : 'justify-start'
            )}>
            <div
                className={cn(
                    'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed [overflow-wrap:anywhere] break-words whitespace-pre-wrap',
                    speaker === 'user'
                        ? 'bg-ink-900 text-white'
                        : 'bg-paper-200 text-ink-800'
                )}>
                {children}
            </div>
        </div>
    )
}

export function Dot({ d = 0 }: { d?: number }) {
    return (
        <span
            className="bg-ink-400 inline-block size-1.5 animate-bounce rounded-full"
            style={{ animationDelay: `${d}s` }}
        />
    )
}

export function MarkdownMessage({
    policy,
    text,
}: {
    policy: ChatLinkPolicy
    text: string
}) {
    return (
        <div className="[&_a]:text-ink-900 [&_pre]:bg-ink-900/5 space-y-2 [&_a]:font-semibold [&_a]:underline [&_li]:ml-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:p-2 [&_pre]:text-xs [&_pre]:break-words [&_pre]:whitespace-pre-wrap [&_strong]:font-bold [&_ul]:list-disc [&_ul]:pl-5">
            <ReactMarkdown
                components={{
                    a: ({ children, href }) => {
                        if (!isSafeChatLink(href, policy))
                            return <>{children}</>
                        const url = href ?? ''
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
                }}
                remarkPlugins={[remarkGfm]}>
                {text}
            </ReactMarkdown>
        </div>
    )
}
