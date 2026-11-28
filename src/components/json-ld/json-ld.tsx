export function JsonLd({ data }: { data: object }) {
    return (
        <script
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(data).replaceAll('<', '\\u003c'),
            }}
            type="application/ld+json"
        />
    )
}
