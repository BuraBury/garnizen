import ArrowLink from '../components/ArrowLink.tsx'
import NumberBadge from '../components/NumberBadge.tsx'
import { Section, SectionHeading, Subtitle } from '../components/Section.tsx'
import { pricesHref } from '../data/links.ts'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import { playStepsOnce } from '../lib/playStepsOnce.ts'

const { heading, subtitle, items, pricesLink } = texts.treatments.firstVisit

// Roman, so the steps don't read as one list with the numbered treatment cards below.
const numerals = ['I', 'II', 'III']

export default function FirstVisit() {
    return (
        <Section id="pierwsza-wizyta" light className="visit-runway">
            <div ref={playStepsOnce} className="visit-stage">
                <div className="page-width">
                    <SectionHeading>{heading}</SectionHeading>
                    <Subtitle>{subtitle}</Subtitle>
                    <ol className="visit-steps mt-8 grid md:mt-12 md:grid-cols-3">
                        {items.map(({ name, text }, index) => {
                            const last = index === items.length - 1

                            return (
                                <li key={name} className="rise flex gap-5 md:block">
                                    <div className="flex flex-col items-center md:flex-row">
                                        <NumberBadge
                                            number={numerals[index]!}
                                            className={`step-badge size-12 border-surface! text-xl ${last ? 'bg-surface text-foreground' : ''}`}
                                        />
                                        {!last && <Arrow />}
                                    </div>
                                    <div
                                        className={`pt-1.5 md:pt-5 md:pr-10 md:pb-0 ${last ? '' : 'pb-10'}`}
                                    >
                                        <h3 className="font-display text-2xl md:text-3xl">
                                            {name}
                                        </h3>
                                        <p className="mt-2 font-normal text-pretty">
                                            {keepShortWords(text)}
                                        </p>
                                    </div>
                                </li>
                            )
                        })}
                    </ol>
                    <ArrowLink href={pricesHref} className="mt-12 w-60 md:mt-16">
                        {pricesLink}
                    </ArrowLink>
                </div>
            </div>
        </Section>
    )
}

function Arrow() {
    return (
        <span
            aria-hidden="true"
            className="step-arrow relative my-3 w-px grow bg-surface/50 after:absolute after:bottom-0 after:left-1/2 after:size-2 after:-translate-x-1/2 after:rotate-45 after:border-r after:border-b after:border-surface/70 md:mx-4 md:my-0 md:h-px md:w-auto md:after:top-1/2 md:after:right-0 md:after:left-auto md:after:translate-x-0 md:after:-translate-y-1/2 md:after:-rotate-45"
        />
    )
}
