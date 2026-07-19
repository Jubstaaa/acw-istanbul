import type { NavItem } from '@/lib/site-config'

export interface InnerNavLink extends NavItem {
    bold?: boolean
    external?: boolean
    modal?: string
}
