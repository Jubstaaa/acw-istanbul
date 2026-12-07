'use client'

import { config, type IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

config.autoAddCss = false

export function FaIcon({
    className,
    icon,
}: {
    className?: string
    icon: IconDefinition
}) {
    return <FontAwesomeIcon className={className} icon={icon} />
}
