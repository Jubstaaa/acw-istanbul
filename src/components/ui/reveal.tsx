'use client'

import type { ReactNode } from 'react'

import { motion } from 'framer-motion'

interface RevealProps {
    children: ReactNode
    className?: string
    delay?: number
    y?: number
}

export function Reveal({
    children,
    className,
    delay = 0,
    y = 24,
}: RevealProps) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y }}
            transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ margin: '-80px', once: true }}
            whileInView={{ opacity: 1, y: 0 }}>
            {children}
        </motion.div>
    )
}
