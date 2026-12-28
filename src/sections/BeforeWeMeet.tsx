import Crown from '../components/Crown.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import Townhouse from '../components/Townhouse.tsx'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import { revealOnView } from '../lib/revealOnView.ts'

const { heading, items } = texts.beforeWeMeet

const places = [
    'lg:col-start-1 lg:row-start-2 lg:self-end',
    'lg:col-start-3 lg:row-start-2 lg:self-end',
    'lg:col-start-3 lg:row-start-1 lg:pt-10',
]

export default function BeforeWeMeet() {
    return (
        <Section
            id="zanim-sie-zobaczymy"
            light
            className="relative bg-foreground px-gutter pt-crown pb-section text-surface lg:pb-0"
        >
            <Crown className="text-card-linen" />
            <div className="townhouse page-width lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-6">
                <SectionHeading>{heading}</SectionHeading>
                <Townhouse className="townhouse-drawing hidden self-end lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:block" />
                <dl className="mt-8 grid gap-x-column gap-y-8 md:mt-12 md:grid-cols-2 lg:contents">
                    {items.map(({ name, text }, index) => (
                        <div
                            key={name}
                            ref={revealOnView}
                            className={`rise border-t border-surface/25 pt-5 first:border-t-0 first:pt-0 md:nth-2:border-t-0 md:nth-2:pt-0 lg:border-t-0 lg:pb-10 ${places[index]}`}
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
