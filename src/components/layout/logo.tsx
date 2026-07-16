import Image from 'next/image'
import { cn } from '@/lib/utils'

interface LogoProps {
    className?: string
    onDark?: boolean
}

export function Logo({ className, onDark = false }: LogoProps) {
    return (
        <Image
            src={onDark ? '/assets/images/logo-transparent.png' : '/assets/images/logo.png'}
            alt="ACW İstanbul Reklam Ajansı"
            width={168}
            height={56}
            priority
            className={cn('h-8 w-auto', className)}
        />
    )
}
