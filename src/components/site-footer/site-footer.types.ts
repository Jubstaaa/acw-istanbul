export interface FooterNavLink {
    external?: boolean
    href: string
    label: string
    modal?: string
}

export interface FooterNavRowProps {
    links: FooterNavLink[]
}
