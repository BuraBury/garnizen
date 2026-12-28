import type { CSSProperties } from 'react'
import studioRoom from '../assets/studio-room.jpg'
import { contactFormHref } from '../data/links.ts'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import ArrowLink from './ArrowLink.tsx'
import Crown from './Crown.tsx'

type Props = {
    id: string
    heading: string
    lead: string
    paragraphs: string[]
    price?: string
    cta?: string
    ctaHref?: string
}

export default function TreatmentOpening({
    id,
    heading,
    lead,
    paragraphs,
    price,
    cta = texts.book,
    ctaHref = contactFormHref,
}: Props) {
    return (
        <section aria-labelledby={id}>
            <div className="grid">
                <div className="treatment-opening-photo">
                    <img
                        src={studioRoom}
                        alt={texts.about.photoAlt}
                        width={1581}
                        height={995}
                        className="size-full object-cover object-[47%_50%]"
                    />
                    <div aria-hidden="true" className="treatment-opening-shade" />
                </div>
                <div className="treatment-opening-intro text-foreground">
                    <h1
                        id={id}
                        className="treatment-opening-title font-display"
                        style={{ '--title-length': heading.length } as CSSProperties}
                    >
                        {heading}
                    </h1>
                    <p className="treatment-opening-lead font-display text-pretty">
                        {keepShortWords(lead)}
                    </p>
                    <div className="grid gap-5">
                        {price && (
                            <dl className="grid gap-2">
                                <dt className="eyebrow">{texts.treatments.price}</dt>
                                <dd className="font-display text-3xl/none lining-nums">{price}</dd>
                            </dl>
                        )}
                        <ArrowLink href={ctaHref} className="w-60">
                            {cta}
                        </ArrowLink>
                    </div>
                </div>
            </div>
            <div
                data-light
                className="relative bg-card-linen px-gutter pt-crown pb-14 text-surface lg:pb-20"
            >
                <Crown className="text-foreground" />
                <div className="page-width grid gap-x-column gap-y-4 font-normal lg:auto-cols-fr lg:grid-flow-col">
                    {paragraphs.map((paragraph) => (
                        <p key={paragraph} className="max-w-[60ch] text-pretty">
                            {keepShortWords(paragraph)}
                        </p>
                    ))}
                </div>
            </div>
        </section>
    )
}
