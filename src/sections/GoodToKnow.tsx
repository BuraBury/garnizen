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

type Topic = {
    id: string
    name: string
    lead?: string
    note?: string
    groups: PointGroup[]
    ruled?: boolean
}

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
    rows.push({ ...toTopic('przed-spotkaniem', preparation), ruled: true })
    if (aftercare) {
        rows.push({
            id: 'po-zabiegu',
            name: aftercare.heading,
            groups: aftercare.groups,
            ruled: true,
        })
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
                    {topics.map(({ id, name, lead, note, groups }) => (
                        <ListGroup key={id} id={id} name={name}>
                            <TopicPoints lead={lead} groups={groups} className="mt-4" />
                            {note && <UrgentNote text={note} />}
                        </ListGroup>
                    ))}
                </div>
                <div className="md:hidden">
                    <TopicPoints {...aboutPoints} layout="compact" className="mb-6" />
                    {rows.map(({ id, name, lead, groups, ruled }) => (
                        <Accordion
                            key={id}
                            id={accordionId(id)}
                            name="good-to-know"
                            title={name}
                            flush={ruled}
                        >
                            <TopicPoints
                                lead={lead}
                                groups={groups}
                                layout={ruled ? 'ruled' : 'compact'}
                            />
                        </Accordion>
                    ))}
                    {lists.preparation.note && <UrgentNote text={lists.preparation.note} />}
                </div>
            </SidebarLayout>
        </Section>
    )
}

type Layout = 'wide' | 'compact' | 'ruled'

type TopicPointsProps = Pick<Topic, 'lead' | 'groups'> & { layout?: Layout; className?: string }

const rowClassNames: Record<Layout, string> = {
    wide: 'rise border-b border-rule py-3',
    compact: 'py-2 first:pt-0',
    ruled: 'border-t border-rule py-2.5 last:pb-0',
}

function TopicPoints({ lead, groups, layout = 'wide', className = '' }: TopicPointsProps) {
    const leadStyle =
        layout === 'ruled' ? 'font-normal' : 'font-display text-xl/snug md:text-2xl/snug'

    return (
        <div className={`flex flex-col gap-6 md:gap-10 ${className}`}>
            {lead && (
                <p className={`max-w-[60ch] text-pretty ${leadStyle}`}>{keepShortWords(lead)}</p>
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
                                className={`${rowClassNames[layout]} ${layout === 'wide' && !name ? 'first:border-t' : ''}`}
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
