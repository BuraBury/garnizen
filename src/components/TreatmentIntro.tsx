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
    cta?: string
    children?: ReactNode
}

export default function TreatmentIntro({
    id,
    heading,
    lead,
    paragraphs,
    cta = texts.book,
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
                <div className="mt-5 flex flex-col gap-5 xl:mb-16">
                    <ArrowLink href={contactFormHref} accent className="w-60">
                        {cta}
                    </ArrowLink>
                    {children}
                </div>
            </PhotoIntro>
        </section>
    )
}
