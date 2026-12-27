import { keepShortWords } from '../lib/keepShortWords.ts'
import NumberBadge from './NumberBadge.tsx'
import { Section, SectionHeading } from './Section.tsx'

type Props = {
    id: string
    heading: string
    lead?: string
    items: string[]
    note?: string
}

export default function VisitGuide({ id, heading, lead, items, note }: Props) {
    return (
        <Section id={id} light className="bg-card-linen px-gutter py-12 text-surface md:py-20">
            <div className="page-width">
                <SectionHeading>{heading}</SectionHeading>
                {lead && (
                    <p className="mt-4 max-w-[60ch] font-display text-2xl text-pretty md:text-3xl">
                        {keepShortWords(lead)}
                    </p>
                )}
                <ol className="mt-6 gap-x-column md:mt-8 md:columns-2">
                    {items.map((item, index) => (
                        <li
                            key={item}
                            className="rise mb-4 flex break-inside-avoid gap-5 last:mb-0"
                        >
                            <NumberBadge number={index + 1} className="size-10 text-lg" />
                            <p className="pt-1.5 font-normal text-pretty">{keepShortWords(item)}</p>
                        </li>
                    ))}
                </ol>
                {note && (
                    <p className="mt-8 border-t border-rule pt-5 font-medium text-pretty">
                        {keepShortWords(note)}
                    </p>
                )}
            </div>
        </Section>
    )
}
