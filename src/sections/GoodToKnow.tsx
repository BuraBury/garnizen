import { useEffect } from 'react'
import Accordion from '../components/Accordion.tsx'
import BookingLink from '../components/BookingLink.tsx'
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
    indications?: PointList
    contraindications?: PointList
    preparation: PointList
    aftercare?: { heading: string; groups: PointGroup[] }
}

const contraindicationsId = 'przeciwwskazania'

const toTopic = (id: string, { heading, lead, note, items }: PointList): Topic => ({
    id,
    name: heading,
    lead,
    note,
    groups: [{ items }],
})

function listTopics({ indications, contraindications, preparation, aftercare }: Props) {
    const topics: Topic[] = []
    if (indications) topics.push(toTopic('wskazania', indications))
    if (contraindications) topics.push(toTopic(contraindicationsId, contraindications))
    topics.push(toTopic('przed-spotkaniem', preparation))
    if (aftercare) {
        topics.push({ id: 'po-zabiegu', name: aftercare.heading, groups: aftercare.groups })
    }
    return topics
}

export default function GoodToKnow(props: Props) {
    const topics = listTopics(props)
    const hasOneTopic = topics.length === 1
    useEffect(openLinkedAccordion, [])

    return (
        <Section id="warto-wiedziec" className="relative px-gutter pt-crown pb-section">
            <Crown className="text-hairline" />
            <SidebarLayout
                sidebarClassName="contents md:block md:[@media(min-height:36rem)]:sticky"
                sidebar={
                    <>
                        <SectionHeading>
                            <span className="text-accent">{texts.goodToKnow.heading}</span>
                        </SectionHeading>
                        {!hasOneTopic && (
                            <ContentsNav
                                label={texts.goodToKnow.contents}
                                items={topics}
                                className="mt-6 max-md:hidden"
                            />
                        )}
                        <BookingLink className="w-full max-w-60 max-md:order-last md:mt-10 md:max-w-48" />
                    </>
                }
            >
                <div className="flex flex-col gap-16 max-md:hidden">
                    {topics.map(({ id, name, ...points }) => (
                        <ListGroup key={id} id={id} name={name}>
                            <TopicPoints {...points} className="mt-4" />
                        </ListGroup>
                    ))}
                </div>
                <div className="md:hidden">
                    {topics.map(({ id, name, ...points }) => (
                        <Accordion
                            key={id}
                            id={accordionId(id)}
                            name="good-to-know"
                            title={name}
                            open={hasOneTopic || id === contraindicationsId}
                        >
                            <TopicPoints {...points} compact />
                        </Accordion>
                    ))}
                </div>
            </SidebarLayout>
        </Section>
    )
}

type TopicPointsProps = Omit<Topic, 'id' | 'name'> & { compact?: boolean; className?: string }

function TopicPoints({ lead, note, groups, compact = false, className = '' }: TopicPointsProps) {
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
            {note && <p className="max-w-[60ch] font-medium text-pretty">{keepShortWords(note)}</p>}
        </div>
    )
}
