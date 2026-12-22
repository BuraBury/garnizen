import ArrowLink from '../components/ArrowLink.tsx'
import BookingLink from '../components/BookingLink.tsx'
import Crown from '../components/Crown.tsx'
import GrainGradient from '../components/GrainGradient.tsx'
import PhotoIntro from '../components/PhotoIntro.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import StudioPhoto from '../components/StudioPhoto.tsx'
import { creamField } from '../data/glows.ts'
import { instagramUrl } from '../data/links.ts'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import { revealOnView } from '../lib/revealOnView.ts'

export default function About() {
    const { heading, subtitle, lead, credo, who, collaboration } = texts.about

    return (
        <Section id="o-gabinecie" className="relative">
            <Crown className="text-hairline" />
            <div className="@container px-gutter py-section">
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
                    photo={<StudioPhoto />}
                    body={<BookingLink className="mt-5 w-60" />}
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
            <div id="o-mnie" className="relative">
                <Crown className="text-hairline" />
                <div className="@container px-gutter py-section">
                    <PhotoIntro
                        heading={
                            <h3 className="font-display text-display text-accent">{who.heading}</h3>
                        }
                        text={who.intro}
                        photo={<StudioPhoto />}
                        body={
                            <ArrowLink href={instagramUrl} newTab accent className="mt-5 w-60">
                                {who.follow}
                            </ArrowLink>
                        }
                    />
                </div>
                <div className="px-gutter py-section">
                    <div className="page-width grid gap-12">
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
                </div>
            </div>
            <div className="px-gutter pb-section">
                <div
                    id="wspolpraca"
                    ref={revealOnView}
                    className="fade-reveal mx-auto grid max-w-4xl scroll-my-6 gap-x-12 gap-y-8 glass px-6 py-10 shadow-hairline [--glass-fill:var(--color-cta)] md:grid-cols-2 md:p-12"
                >
                    <div className="flex flex-col gap-4">
                        <h3 className="font-display text-4xl text-balance text-porcelain md:text-5xl">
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
                        <BookingLink>{collaboration.cta}</BookingLink>
                    </div>
                </div>
            </div>
        </Section>
    )
}
