'use client'

import type { ReactNode } from 'react'

import { motion } from 'framer-motion'

interface RevealProps {
    as?: 'div' | 'li'
    children: ReactNode
    className?: string
    delay?: number
    y?: number
}

export function Reveal({
    as = 'div',
    children,
    className,
    delay = 0,
    y = 24,
}: RevealProps) {
    const MotionTag = motion[as] as typeof motion.div

    return (
        <MotionTag
            className={className}
            initial={{ opacity: 0, y }}
            transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ margin: '-80px', once: true }}
            whileInView={{ opacity: 1, y: 0 }}>
            {children}
        </MotionTag>
    )
}
