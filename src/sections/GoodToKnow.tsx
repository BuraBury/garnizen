import { useEffect } from 'react'
import Accordion from '../components/Accordion.tsx'
import ContentsNav from '../components/ContentsNav.tsx'
import Crown from '../components/Crown.tsx'
import ListGroup from '../components/ListGroup.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import SidebarLayout from '../components/SidebarLayout.tsx'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import { accordionId, openLinkedAccordion } from '../lib/linkedAccordion.ts'

type PointGroup = { name?: string; items: string[] }

type PointList = { heading: string; lead?: string; note?: string; items: string[] }

type Topic = { id: string; name: string; lead?: string; note?: string; groups: PointGroup[] }

type Props = {
    about: string[]
    indications?: PointList
    contraindications?: PointList
    preparation: PointList
    aftercare?: { heading: string; groups: PointGroup[] }
}

const toTopic = (id: string, { heading, lead, note, items }: PointList): Topic => ({
    id,
    name: heading,
    lead,
    note,
    groups: [{ items }],
})

function listRows({
    indications,
    contraindications,
    preparation,
    aftercare,
}: Omit<Props, 'about'>) {
    const rows: Topic[] = []
    if (indications) rows.push(toTopic('wskazania', indications))
    if (contraindications) rows.push(toTopic('przeciwwskazania', contraindications))
    rows.push(toTopic('przed-spotkaniem', preparation))
    if (aftercare) {
        rows.push({ id: 'po-zabiegu', name: aftercare.heading, groups: aftercare.groups })
    }
    return rows
}

export default function GoodToKnow({ about, ...lists }: Props) {
    const [lead, ...details] = about
    const aboutPoints = { lead, groups: details.length > 0 ? [{ items: details }] : [] }
    const rows = listRows(lists)
    const topics: Topic[] = [
        { id: 'o-zabiegu', name: texts.goodToKnow.about, ...aboutPoints },
        ...rows,
    ]
    useEffect(openLinkedAccordion, [])

    return (
        <Section
            id="warto-wiedziec"
            light
            className="relative bg-card-linen px-gutter pt-crown pb-section text-surface"
        >
            <Crown className="text-foreground" />
            <SidebarLayout
                sidebarClassName="md:[@media(min-height:32rem)]:sticky"
                sidebar={
                    <>
                        <SectionHeading>{texts.goodToKnow.heading}</SectionHeading>
                        <ContentsNav
                            label={texts.goodToKnow.contents}
                            items={topics}
                            className="mt-6 max-md:hidden"
                        />
                    </>
                }
            >
                <div className="flex flex-col gap-16 max-md:hidden">
                    {topics.map(({ id, name, note, ...points }) => (
                        <ListGroup key={id} id={id} name={name}>
                            <TopicPoints {...points} className="mt-4" />
                            {note && <UrgentNote text={note} />}
                        </ListGroup>
                    ))}
                </div>
                <div className="md:hidden">
                    <TopicPoints {...aboutPoints} compact className="mb-6" />
                    {rows.map(({ id, name, lead, groups }) => (
                        <Accordion key={id} id={accordionId(id)} name="good-to-know" title={name}>
                            <TopicPoints lead={lead} groups={groups} compact />
                        </Accordion>
                    ))}
                    {lists.preparation.note && <UrgentNote text={lists.preparation.note} />}
                </div>
            </SidebarLayout>
        </Section>
    )
}

type TopicPointsProps = Pick<Topic, 'lead' | 'groups'> & { compact?: boolean; className?: string }

function TopicPoints({ lead, groups, compact = false, className = '' }: TopicPointsProps) {
    const row = compact ? 'py-2 first:pt-0' : 'rise border-b border-rule py-3'

    return (
        <div className={`flex flex-col gap-6 md:gap-10 ${className}`}>
            {lead && (
                <p className="max-w-[60ch] font-display text-xl/snug text-pretty md:text-2xl/snug">
                    {keepShortWords(lead)}
                </p>
            )}
            {groups.map(({ name, items }) => (
                <div key={items[0]}>
                    {name && (
                        <h4 className="mb-3 font-display text-xl/tight md:mb-1 md:text-2xl/tight">
                            {name}
                        </h4>
                    )}
                    <ul>
                        {items.map((item) => (
                            <li
                                key={item}
                                className={`${row} ${name || compact ? '' : 'first:border-t'}`}
                            >
                                <p className="max-w-[60ch] font-normal text-pretty">
                                    {keepShortWords(item)}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    )
}

function UrgentNote({ text }: { text: string }) {
    return (
        <p className="mt-10 border border-marker px-5 py-4 font-display text-xl/snug font-medium text-pretty md:px-6 md:py-5 md:text-2xl/snug">
            {keepShortWords(text)}
        </p>
    )
}
