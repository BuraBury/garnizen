import { keepShortWords } from '../lib/keepShortWords.ts'
import Crown from './Crown.tsx'
import { Section, SectionHeading } from './Section.tsx'

type ConditionList = { heading: string; items: string[] }

type Props = { indications: ConditionList; contraindications: ConditionList }

export default function TreatmentConditions({ indications, contraindications }: Props) {
    return (
        <div className="relative px-gutter py-section">
            <Crown className="text-hairline" />
            <div className="page-width grid gap-x-column gap-y-section md:grid-cols-2">
                {[
                    { id: 'wskazania', ...indications },
                    { id: 'przeciwwskazania', ...contraindications },
                ].map(({ id, heading, items }) => (
                    <Section key={id} id={id}>
                        <SectionHeading>
                            <span className="text-accent">{heading}</span>
                        </SectionHeading>
                        <ul className="mt-10 divide-y divide-hairline">
                            {items.map((item) => (
                                <li
                                    key={item}
                                    className="rise py-3 font-normal text-pretty first:pt-0"
                                >
                                    {keepShortWords(item)}
                                </li>
                            ))}
                        </ul>
                    </Section>
                ))}
            </div>
        </div>
    )
}
