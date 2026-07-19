import Image from 'next/image'

import { cn } from '@/lib/utils'

interface LogoProps {
    className?: string
    onDark?: boolean
}

export function Logo({ className, onDark = false }: LogoProps) {
    return (
        <Image
            priority
            alt="ACW İstanbul Reklam Ajansı"
            className={cn('h-8 w-auto', className)}
            height={56}
            width={168}
            src={
                onDark
                    ? '/assets/images/logo-transparent.png'
                    : '/assets/images/logo.png'
            }
        />
    )
}
