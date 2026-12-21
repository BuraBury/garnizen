import { keepShortWords } from '../lib/keepShortWords.ts'
import Crown from './Crown.tsx'
import { Section, SectionHeading } from './Section.tsx'

type ConditionList = { heading: string; items: string[] }

type Props = { indications?: ConditionList; contraindications: ConditionList }

export default function TreatmentConditions({ indications, contraindications }: Props) {
    const lists = [
        indications && { id: 'wskazania', ...indications },
        { id: 'przeciwwskazania', ...contraindications },
    ].filter((list) => list !== undefined)
    const wide = lists.length === 1
    const listLayout = wide ? 'grid gap-x-column md:grid-cols-2' : 'divide-y divide-hairline'
    const itemBorder = wide
        ? 'border-t border-hairline first:border-t-0 md:nth-2:border-t-0 md:nth-2:pt-0'
        : ''

    return (
        <div className="relative px-gutter py-section">
            <Crown className="text-hairline" />
            <div className="page-width grid gap-x-column gap-y-section md:grid-cols-2">
                {lists.map(({ id, heading, items }) => (
                    <Section key={id} id={id} className={wide ? 'md:col-span-2' : undefined}>
                        <SectionHeading>
                            <span className="text-accent">{heading}</span>
                        </SectionHeading>
                        <ul className={`mt-10 ${listLayout}`}>
                            {items.map((item) => (
                                <li
                                    key={item}
                                    className={`rise py-3 font-normal text-pretty first:pt-0 ${itemBorder}`}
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
