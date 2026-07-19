export interface FaqItem {
    a: string
    q: string
}

export interface FaqAccordionProps {
    items: FaqItem[]
    variant?: 'light' | 'panel' | 'standalone'
}
