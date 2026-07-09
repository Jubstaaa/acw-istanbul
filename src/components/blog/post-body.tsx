export function PostBody({ content }: { content: string }) {
    return <div className="prose-acw" dangerouslySetInnerHTML={{ __html: content }} />
}
