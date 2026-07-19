export interface TeamMember {
    bio: { en: string; tr: string }
    code: string
    name: string
    photo: string | null
    role: { en: string; tr: string }
}

export interface TeamGridProps {
    subtitle?: string
    title?: string
    variant?: 'grid' | 'cards'
}
