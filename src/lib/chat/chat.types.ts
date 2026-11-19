import type { UIMessage } from 'ai'

export type ChatUIMessage = UIMessage<
    never,
    { suggestions: { items: string[] } }
>
