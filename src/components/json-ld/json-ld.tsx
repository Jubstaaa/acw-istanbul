// JSON.stringify leaves `<` alone, so a CMS string containing </script> would
// end the tag early; \u003c keeps the JSON identical once parsed.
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
