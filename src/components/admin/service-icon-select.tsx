'use client'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { FieldLabel, useField } from '@payloadcms/ui'

import { listIconByName } from '@/lib/service-icon-map'
import { SERVICE_ICON_OPTIONS } from '@/lib/service-icons'

interface ServiceIconSelectProps {
    field?: { label?: string }
    path: string
}

export function ServiceIconSelect({ field, path }: ServiceIconSelectProps) {
    const { setValue, value } = useField<string>({ path })

    return (
        <div className="field-type" style={{ marginBottom: 20 }}>
            <FieldLabel label={field?.label ?? 'Liste İkonu'} path={path} />
            <div
                style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 8,
                }}>
                {SERVICE_ICON_OPTIONS.map(opt => {
                    const icon = listIconByName[opt.value]
                    const active = value === opt.value
                    return (
                        <button
                            key={opt.value}
                            onClick={() => {
                                setValue(active ? '' : opt.value)
                            }}
                            style={{
                                alignItems: 'center',
                                background: active
                                    ? 'var(--theme-elevation-100)'
                                    : 'transparent',
                                border: active
                                    ? '2px solid var(--theme-success-500)'
                                    : '1px solid var(--theme-elevation-150)',
                                borderRadius: 6,
                                color: 'var(--theme-elevation-800)',
                                cursor: 'pointer',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 6,
                                padding: '12px 4px',
                                width: 88,
                            }}
                            title={opt.label}
                            type="button">
                            {icon && (
                                <FontAwesomeIcon
                                    icon={icon}
                                    style={{ fontSize: 20 }}
                                />
                            )}
                            <span
                                style={{
                                    fontSize: 11,
                                    lineHeight: 1.2,
                                    textAlign: 'center',
                                }}>
                                {opt.label}
                            </span>
                        </button>
                    )
                })}
            </div>
        </div>
    )
}
