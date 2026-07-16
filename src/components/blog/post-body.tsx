import { RichText } from '@payloadcms/richtext-lexical/react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

export function PostBody({ content }: { content: DefaultTypedEditorState }) {
    return <RichText className="prose-acw" data={content} />
}
