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
    cta?: { href: string; label: string }
}

const booking = { href: contactFormHref, label: texts.book }

export default function TreatmentIntro({
    id,
    heading,
    lead,
    paragraphs,
    price,
    cta = booking,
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
                <ArrowLink href={cta.href} accent className="mt-5 w-60 xl:mb-16">
                    {cta.label}
                </ArrowLink>
            </PhotoIntro>
        </section>
    )
}
