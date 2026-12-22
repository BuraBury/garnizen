import type { ReactNode } from 'react'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import BookingLink from './BookingLink.tsx'
import Crown from './Crown.tsx'
import PhotoIntro from './PhotoIntro.tsx'

type Props = {
    id: string
    heading: string
    lead: string
    paragraphs: string[]
    price?: string
    cta?: string
    photo?: ReactNode
}

export default function TreatmentIntro({
    id,
    heading,
    lead,
    paragraphs,
    price,
    cta,
    photo,
}: Props) {
    return (
        <section aria-labelledby={id} className="bg-surface pt-header">
            <div className="relative @container px-gutter py-section">
                <Crown className="text-hairline" />
                <PhotoIntro
                    heading={
                        <h1 id={id} className="font-display text-display text-accent">
                            {heading}
                        </h1>
                    }
                    text={lead}
                    photo={photo}
                    body={
                        <>
                            {paragraphs.map((paragraph) => (
                                <p key={paragraph} className="font-normal text-pretty">
                                    {keepShortWords(paragraph)}
                                </p>
                            ))}
                            {price && (
                                <dl className="mt-3 flex items-baseline justify-between gap-6 border-t border-hairline pt-4">
                                    <dt className="eyebrow">{texts.treatments.price}</dt>
                                    <dd className="font-display text-3xl lining-nums">{price}</dd>
                                </dl>
                            )}
                            <BookingLink className={`mt-5 w-60 ${photo ? 'xl:mb-16' : ''}`}>
                                {cta}
                            </BookingLink>
                        </>
                    }
                />
            </div>
        </section>
    )
}
