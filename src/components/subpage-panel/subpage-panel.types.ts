import type { ReactNode } from 'react'

export interface SubpagePanelProps {
    after?: ReactNode
    beforeCard?: ReactNode
    children: ReactNode
    heading?: ReactNode
    headingClassName?: string
}
