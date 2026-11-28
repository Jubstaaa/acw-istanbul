'use client'

import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export function FaIcon({
    className,
    icon,
}: {
    className?: string
    icon: IconDefinition
}) {
    return <FontAwesomeIcon className={className} icon={icon} />
}
