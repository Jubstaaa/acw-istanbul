export function JsonLd({ data }: { data: object }) {
    return (
        <script
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
            type="application/ld+json"
        />
    )
}
