import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

import { RichText } from '@payloadcms/richtext-lexical/react'

export function PostBody({ content }: { content: DefaultTypedEditorState }) {
    return (
        <RichText
            className="prose prose-neutral prose-headings:font-medium prose-headings:text-ink-950 prose-a:font-semibold prose-a:text-ink-900 prose-a:decoration-brand prose-a:underline-offset-2 prose-strong:text-ink-950 prose-blockquote:border-brand prose-img:rounded-xl marker:text-brand max-w-none"
            data={content}
        />
    )
}
