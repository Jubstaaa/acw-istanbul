'use client'

import type { ReactNode } from 'react'

import { ServiceCta } from './service-cta'
import { ServiceHero, type ServiceHeroStyle } from './service-hero'
import { type PortfolioItem, ServicePortfolio } from './service-portfolio'
import {
    ProcessSection,
    ServicesSection,
    WhyAcwSection,
} from './service-sections'

export interface ServicePageProps {
    compact: boolean
    heroImage: string
    heroStyle: ServiceHeroStyle
    intro: ReactNode
    namespace: string
    portfolio: PortfolioItem[]
    roomyServices?: boolean
    whyAcwIcons: number[]
}

export function ServicePage({
    compact,
    heroImage,
    heroStyle,
    intro,
    namespace,
    portfolio,
    roomyServices = false,
    whyAcwIcons,
}: ServicePageProps) {
    return (
        <div className="w-full bg-white font-sans text-gray-900">
            <ServiceHero
                image={heroImage}
                namespace={namespace}
                style={heroStyle}
            />
            {intro}
            <WhyAcwSection
                compact={compact}
                icons={whyAcwIcons}
                namespace={namespace}
            />
            <ServicesSection
                compact={compact}
                namespace={namespace}
                roomy={roomyServices}
            />
            <section className="mb-[-30px] w-full bg-white font-sans text-gray-900">
                <ProcessSection compact={compact} namespace={namespace} />
                <ServicePortfolio
                    compact={compact}
                    items={portfolio}
                    namespace={namespace}
                />
            </section>
            <ServiceCta />
        </div>
    )
}
