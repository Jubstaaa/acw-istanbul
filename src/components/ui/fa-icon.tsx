'use client'

import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

// Thin client wrapper so FontAwesome icons can be used inside Server Components
// (matching the old site, which used FontAwesome throughout) without the icon
// package being externalized at runtime.
export function FaIcon({
    className,
    icon,
}: {
    className?: string
    icon: IconDefinition
}) {
    return <FontAwesomeIcon className={className} icon={icon} />
}
