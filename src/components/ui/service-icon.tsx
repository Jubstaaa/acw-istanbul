import {
    Camera,
    Clapperboard,
    Code2,
    type LucideIcon,
    Megaphone,
    PenTool,
    Search,
    Server,
    Share2,
    Sparkles,
} from 'lucide-react'

import { cn } from '@/lib/utils'

const map: Record<string, LucideIcon> = {
    Camera,
    Clapperboard,
    Code2,
    Megaphone,
    PenTool,
    Search,
    Server,
    Share2,
    Sparkles,
}

export function ServiceIcon({
    className,
    name,
}: {
    className?: string
    name: string
}) {
    const Icon = map[name] ?? Sparkles
    return <Icon className={cn('size-6', className)} />
}
