'use client'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'

// Thin client wrapper so FontAwesome icons can be used inside Server Components
// (matching the old site, which used FontAwesome throughout) without the icon
// package being externalized at runtime.
export function FaIcon({ icon, className }: { icon: IconDefinition; className?: string }) {
    return <FontAwesomeIcon icon={icon} className={className} />
}
