import type { NavItem } from '@/lib/site-config'

export interface HeroBottomLink extends NavItem {
    bold?: boolean
    external?: boolean
    modal?: string
}
