import { keepShortWords } from '../lib/keepShortWords.ts'
import Crown from './Crown.tsx'
import { Section, SectionHeading } from './Section.tsx'

type ConditionList = { heading: string; items: string[] }

type Props = { indications?: ConditionList; contraindications: ConditionList }

export default function TreatmentConditions({ indications, contraindications }: Props) {
    const contraindicationList = { id: 'przeciwwskazania', ...contraindications }
    const lists = indications
        ? [{ id: 'wskazania', ...indications }, contraindicationList]
        : [contraindicationList]
    const wide = !indications

    return (
        <div className="relative px-gutter pt-crown pb-section">
            <Crown className="text-hairline" />
            <div className="page-width grid gap-x-column gap-y-section md:grid-cols-2">
                {lists.map(({ id, heading, items }) => (
                    <Section key={id} id={id} className={wide ? 'md:col-span-2' : undefined}>
                        <SectionHeading>
                            <span className="text-accent">{heading}</span>
                        </SectionHeading>
                        <ul
                            className={`mt-6 md:mt-10 ${wide ? 'grid gap-x-column md:grid-cols-2' : ''}`}
                        >
                            {items.map((item) => (
                                <li
                                    key={item}
                                    className={`rise border-t border-hairline py-3 font-normal text-pretty first:border-t-0 first:pt-0 ${wide ? 'md:nth-2:border-t-0 md:nth-2:pt-0' : ''}`}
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
