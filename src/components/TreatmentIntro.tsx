import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import ArrowLink from './ArrowLink.tsx'
import PhotoIntro from './PhotoIntro.tsx'

type Props = {
    id: string
    heading: string
    lead: string
    paragraphs: string[]
    priceName: string
}

export default function TreatmentIntro({ id, heading, lead, paragraphs, priceName }: Props) {
    const price = texts.prices.groups
        .flatMap((group) => group.items)
        .find((item) => item.name === priceName)?.price

    return (
        <section
            aria-labelledby={id}
            className="bg-surface px-gutter pt-[calc(var(--spacing-header)+3rem)] pb-section"
        >
            <PhotoIntro
                heading={
                    <h1 id={id} className="font-display text-display text-accent">
                        {heading}
                    </h1>
                }
                text={lead}
                body={
                    <>
                        {paragraphs.map((paragraph) => (
                            <p key={paragraph} className="font-normal text-pretty">
                                {keepShortWords(paragraph)}
                            </p>
                        ))}
                        {price && (
                            <dl className="mt-3 flex items-baseline justify-between gap-6 border-t border-hairline pt-4">
                                <dt className="text-xs tracking-[0.32em] uppercase">
                                    {texts.treatments.price}
                                </dt>
                                <dd className="font-display text-3xl lining-nums">{price}</dd>
                            </dl>
                        )}
                        <ArrowLink href="#kontakt" className="mt-5 w-60 [&:hover_svg]:text-accent">
                            {texts.book}
                        </ArrowLink>
                    </>
                }
            />
        </section>
    )
}
