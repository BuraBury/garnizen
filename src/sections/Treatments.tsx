import Crown from '../components/Crown.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import TreatmentCard from '../components/TreatmentCard.tsx'
import { oliveField } from '../data/glows.ts'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'

const cardLooks = [
    { look: 'bg-card-linen' },
    { look: 'text-foreground', field: oliveField },
    { look: 'bg-card-rose' },
]

export default function Treatments() {
    const { heading, question, intro, items } = texts.treatments

    return (
        <Section id="zabiegi" light className="relative bg-foreground text-surface">
            <Crown className="absolute inset-x-0 top-0 text-card-linen" />
            <div className="px-gutter py-section">
                <div className="page-width grid gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-8 md:grid-cols-[3fr_7fr]">
                    <SectionHeading>{heading}</SectionHeading>
                    <div className="flex max-w-[60ch] flex-col gap-5 font-normal text-pretty">
                        <p className="font-display text-3xl text-balance md:text-4xl">
                            {keepShortWords(question)}
                        </p>
                        {intro.map((paragraph) => (
                            <p key={paragraph}>{keepShortWords(paragraph)}</p>
                        ))}
                    </div>
                </div>
            </div>
            <ol>
                {items.map((item, index) => (
                    <TreatmentCard
                        key={item.name}
                        number={index + 1}
                        {...cardLooks[index]}
                        {...item}
                    />
                ))}
            </ol>
        </Section>
    )
}
