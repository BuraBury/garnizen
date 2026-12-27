import AboutMeIntro from '../components/AboutMeIntro.tsx'
import ArchEntrance from '../components/ArchEntrance.tsx'
import ArrowLink from '../components/ArrowLink.tsx'
import BookingLink from '../components/BookingLink.tsx'
import CenteredTarget from '../components/CenteredTarget.tsx'
import Credentials from '../components/Credentials.tsx'
import GrainGradient from '../components/GrainGradient.tsx'
import PhotoIntro from '../components/PhotoIntro.tsx'
import { Section, SectionHeading, Subtitle } from '../components/Section.tsx'
import { creamField, marsalaField } from '../data/glows.ts'
import { contactFormHref, instagramUrl } from '../data/links.ts'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import { revealOnView } from '../lib/revealOnView.ts'

export default function About() {
    const { heading, subtitle, lead, details, credo, who, collaboration } = texts.about

    return (
        <Section id="o-gabinecie" className="arch:-scroll-mt-header">
            <ArchEntrance className="hidden arch:block" />
            <div className="arch:hidden">
                <PhotoIntro
                    heading={
                        <SectionHeading>
                            <span className="text-accent">{heading}</span>
                            <Subtitle>{subtitle}</Subtitle>
                        </SectionHeading>
                    }
                    lead={lead}
                    paragraphs={[details]}
                >
                    <BookingLink className="mt-5 w-60" />
                </PhotoIntro>
            </div>
            <div data-light className="relative isolate px-gutter py-10 text-surface md:py-section">
                <GrainGradient field={creamField} />
                <p
                    ref={revealOnView}
                    className="credo fade-reveal page-width text-center font-display text-[min(7.6vw,2.25rem)]/tight md:text-5xl"
                >
                    {credo.map((line) => (
                        <span
                            key={line}
                            className="block py-1 max-md:whitespace-nowrap md:text-balance"
                        >
                            {keepShortWords(line)}
                        </span>
                    ))}
                </p>
            </div>
            <div id="o-mnie">
                <AboutMeIntro className="hidden arch:grid" />
                <div className="arch:hidden">
                    <PhotoIntro
                        heading={
                            <h3 className="font-display text-display">
                                <span className="text-accent">{who.heading}</span>
                                <Subtitle>{who.name}</Subtitle>
                            </h3>
                        }
                        lead={who.lead}
                        paragraphs={[who.details]}
                    >
                        <Credentials />
                        <ArrowLink href={instagramUrl} newTab accent className="mt-5 w-60">
                            {who.follow}
                        </ArrowLink>
                    </PhotoIntro>
                </div>
                <div className="px-gutter py-section">
                    <div className="page-width grid gap-8 md:gap-12 lg:grid-cols-3 lg:gap-x-column lg:gap-y-0">
                        {who.steps.map(({ title, text }) => (
                            <div
                                key={title}
                                className="rise border-t border-hairline pt-6 md:pt-8 lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:border-t-0 lg:pt-0"
                            >
                                <h4 className="font-display text-2xl text-balance text-accent md:text-3xl">
                                    {keepShortWords(title)}
                                </h4>
                                <p className="mt-4 font-normal text-pretty">
                                    {keepShortWords(text)}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="px-gutter pb-section">
                <div
                    ref={revealOnView}
                    className="fade-reveal relative isolate mx-auto grid max-w-4xl gap-x-12 gap-y-8 px-6 py-8 md:grid-cols-2 md:p-12"
                >
                    <CenteredTarget id="wspolpraca" />
                    <GrainGradient field={marsalaField} />
                    <div className="flex flex-col gap-4">
                        <h3 className="font-display text-4xl text-balance text-accent md:text-5xl">
                            {collaboration.heading}
                        </h3>
                        <p className="font-display text-xl text-pretty md:text-2xl">
                            {keepShortWords(collaboration.invite)}
                        </p>
                    </div>
                    <div className="flex flex-col gap-8">
                        <ul className="grid gap-4 divide-y divide-accent/40">
                            {collaboration.questions.map((question) => (
                                <li
                                    key={question}
                                    className="pb-4 font-normal text-pretty last:pb-0"
                                >
                                    {keepShortWords(question)}
                                </li>
                            ))}
                        </ul>
                        <ArrowLink href={contactFormHref} accent className="w-60">
                            {collaboration.cta}
                        </ArrowLink>
                    </div>
                </div>
            </div>
        </Section>
    )
}
