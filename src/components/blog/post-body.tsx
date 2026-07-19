import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import { RichText } from '@payloadcms/richtext-lexical/react'

export function PostBody({ content }: { content: DefaultTypedEditorState }) {
    return <RichText className="prose-acw" data={content} />
}
