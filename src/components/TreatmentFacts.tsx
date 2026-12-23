import { keepShortWords } from '../lib/keepShortWords.ts'
import Crown from './Crown.tsx'
import { Section, SectionHeading } from './Section.tsx'

type Props = { id: string; heading: string; items: { name: string; text: string }[] }

export default function TreatmentFacts({ id, heading, items }: Props) {
    return (
        <Section
            id={id}
            light
            className="relative bg-foreground px-gutter pt-crown pb-section text-surface"
        >
            <Crown className="text-card-linen" />
            <div className="page-width">
                <SectionHeading>{heading}</SectionHeading>
                <dl className="mt-8 grid md:mt-12 gap-x-column gap-y-8 md:grid-cols-2 lg:grid-cols-3">
                    {items.map(({ name, text }) => (
                        <div
                            key={name}
                            className="rise border-t border-surface/25 pt-5 first:border-t-0 first:pt-0 md:nth-2:border-t-0 md:nth-2:pt-0 lg:nth-3:border-t-0 lg:nth-3:pt-0"
                        >
                            <dt className="font-display text-2xl md:text-3xl">{name}</dt>
                            <dd className="mt-2 font-normal text-pretty">{keepShortWords(text)}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </Section>
    )
}
