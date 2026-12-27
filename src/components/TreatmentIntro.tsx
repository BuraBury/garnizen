import type { ReactNode } from 'react'
import { contactFormHref } from '../data/links.ts'
import texts from '../data/texts.json'
import ArrowLink from './ArrowLink.tsx'
import PhotoIntro from './PhotoIntro.tsx'

type Props = {
    id: string
    heading: string
    lead: string
    paragraphs: string[]
    price?: string
    cta?: string
    ctaHref?: string
    children?: ReactNode
}

export default function TreatmentIntro({
    id,
    heading,
    lead,
    paragraphs,
    price,
    cta = texts.book,
    ctaHref = contactFormHref,
    children,
}: Props) {
    return (
        <section aria-labelledby={id} className="bg-surface pt-header">
            <PhotoIntro
                heading={
                    <h1 id={id} className="font-display text-display text-accent">
                        {heading}
                    </h1>
                }
                lead={lead}
                paragraphs={paragraphs}
            >
                {price && (
                    <dl className="mt-3 flex items-baseline justify-between gap-6 border-t border-hairline pt-4">
                        <dt className="eyebrow">{texts.treatments.price}</dt>
                        <dd className="font-display text-3xl lining-nums">{price}</dd>
                    </dl>
                )}
                <div className="mt-5 flex flex-col gap-5 xl:mb-16">
                    <ArrowLink href={ctaHref} accent className="w-60">
                        {cta}
                    </ArrowLink>
                    {children}
                </div>
            </PhotoIntro>
        </section>
    )
}
