import {
    Code2,
    PenTool,
    Share2,
    Search,
    Clapperboard,
    Camera,
    Megaphone,
    Server,
    Sparkles,
    type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const map: Record<string, LucideIcon> = {
    Code2,
    PenTool,
    Share2,
    Search,
    Clapperboard,
    Camera,
    Megaphone,
    Server,
    Sparkles,
}

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
    const Icon = map[name] ?? Sparkles
    return <Icon className={cn('size-6', className)} />
}
