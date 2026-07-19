import type { ReactNode } from 'react'

export interface PageHeroProps {
    children?: ReactNode
    className?: string
    description?: string
    title: string
    titleClassName?: string
}
