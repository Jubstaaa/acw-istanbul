import type { NavItem } from '@/lib/site-config'

export interface SlideLink extends NavItem {
    bold?: boolean
    external?: boolean
    modal?: string
}
