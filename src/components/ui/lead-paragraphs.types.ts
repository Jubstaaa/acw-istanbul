export type LeadLine = number | number[]

export interface LeadParagraphsProps {
    className?: string
    leadClassName?: string
    leadLine?: LeadLine | ((lines: string[], index: number) => LeadLine)
    paragraphs: string[]
}
