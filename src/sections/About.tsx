import ArrowLink from '../components/ArrowLink.tsx'
import Crown from '../components/Crown.tsx'
import GrainGradient from '../components/GrainGradient.tsx'
import PhotoIntro from '../components/PhotoIntro.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import { creamField } from '../data/glows.ts'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import { revealOnView } from '../lib/revealOnView.ts'

export default function About() {
    const { heading, subtitle, lead, credo, who, collaboration } = texts.about

    return (
        <Section id="o-gabinecie" className="relative">
            <Crown className="absolute inset-x-0 top-0 text-hairline" />
            <div className="px-gutter py-section">
                <PhotoIntro
                    heading={
                        <SectionHeading>
                            <span className="text-accent">{heading}</span>
                            <span className="mt-6 block font-sans text-base tracking-[0.32em] uppercase md:text-lg">
                                {subtitle}
                            </span>
                        </SectionHeading>
                    }
                    text={lead}
                    body={
                        <ArrowLink href="#kontakt" className="mt-5 w-60 [&:hover_svg]:text-accent">
                            {texts.book}
                        </ArrowLink>
                    }
                />
            </div>
            <div data-light className="relative isolate px-gutter py-section text-surface">
                <GrainGradient field={creamField} />
                <p
                    ref={revealOnView}
                    className="fade-reveal page-width text-center font-display text-4xl md:text-5xl"
                >
                    {credo.map((line) => (
                        <span key={line} className="block py-1 text-balance">
                            {keepShortWords(line)}
                        </span>
                    ))}
                </p>
            </div>
            <div id="o-mnie" className="relative px-gutter py-section">
                <Crown className="absolute inset-x-0 top-0 text-hairline" />
                <PhotoIntro
                    heading={
                        <h3 className="font-display text-display text-accent">{who.heading}</h3>
                    }
                    text={who.intro}
                >
                    <div className="grid gap-12">
                        {who.steps.map(({ title, text }) => (
                            <div key={title} className="rise border-t border-hairline pt-8">
                                <h4 className="font-display text-2xl text-balance text-accent md:text-3xl">
                                    {keepShortWords(title)}
                                </h4>
                                <p className="mt-4 font-normal text-pretty">
                                    {keepShortWords(text)}
                                </p>
                            </div>
                        ))}
                    </div>
                </PhotoIntro>
            </div>
            <div className="px-gutter pb-section">
                <div
                    id="wspolpraca"
                    ref={revealOnView}
                    className="fade-reveal page-width grid scroll-my-6 gap-x-column gap-y-10 rounded-[2rem] glass px-6 shadow-button [--glass-fill:var(--color-cta)] py-12 md:grid-cols-2 md:p-16"
                >
                    <div className="flex flex-col gap-6">
                        <p className="text-xs tracking-[0.32em] text-accent uppercase">
                            {collaboration.label}
                        </p>
                        <h3 className="font-display text-display text-balance text-porcelain">
                            {collaboration.heading}
                        </h3>
                        <p className="font-normal text-pretty">
                            {keepShortWords(collaboration.invite)}
                        </p>
                    </div>
                    <ul className="grid gap-6 md:col-start-2 md:row-span-2 md:row-start-1 md:self-center">
                        {collaboration.questions.map((question) => (
                            <li
                                key={question}
                                className="border-t border-accent/40 pt-6 font-display text-2xl text-pretty first:border-t-0 first:pt-0 md:text-3xl"
                            >
                                {keepShortWords(question)}
                            </li>
                        ))}
                    </ul>
                    <ArrowLink
                        href="#kontakt"
                        className="w-60 md:self-end [&:hover_svg]:text-accent"
                    >
                        {collaboration.cta}
                    </ArrowLink>
                </div>
            </div>
        </Section>
    )
}
