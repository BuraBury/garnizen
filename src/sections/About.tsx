import Crown from '../components/Crown.tsx'
import GrainGradient from '../components/GrainGradient.tsx'
import PhotoPlaceholder from '../components/PhotoPlaceholder.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import { creamField } from '../data/glows.ts'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'

export default function About() {
    const { heading, subtitle, lead, credo, who } = texts.about

    return (
        <Section id="o-gabinecie" className="relative">
            <Crown className="absolute inset-x-0 top-0 text-hairline" />
            <div className="px-gutter py-section">
                <div className="page-width grid gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-8 md:grid-cols-[minmax(max-content,3fr)_7fr]">
                    <SectionHeading>
                        <span className="text-accent">{heading}</span>
                        <span className="mt-6 block font-sans text-base tracking-[0.32em] uppercase md:text-lg">
                            {subtitle}
                        </span>
                    </SectionHeading>
                    <p className="max-w-[60ch] font-display text-2xl text-pretty md:text-3xl">
                        {keepShortWords(lead)}
                    </p>
                </div>
            </div>
            <div data-light className="relative isolate px-gutter py-section text-surface">
                <GrainGradient field={creamField} />
                <p className="page-width text-center font-display text-4xl md:text-5xl">
                    {credo.map((line) => (
                        <span key={line} className="block py-1 text-balance">
                            {keepShortWords(line)}
                        </span>
                    ))}
                </p>
            </div>
            <div className="relative px-gutter py-section">
                <Crown className="absolute inset-x-0 top-0 text-hairline" />
                <div className="page-width grid gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-8 md:grid-cols-2">
                    <h3 className="font-display text-display text-accent md:col-span-2">
                        {who.heading}
                    </h3>
                    <PhotoPlaceholder className="aspect-4/5 w-full max-md:order-1 max-md:mt-4 max-md:max-w-108 md:mt-4" />
                    <p className="max-w-[60ch] font-display text-2xl text-pretty md:mt-4 md:text-3xl md:[text-box:trim-start_cap_alphabetic]">
                        {keepShortWords(who.intro)}
                    </p>
                    <div className="mt-4 grid gap-12 max-md:order-2 md:col-span-2 md:mt-12">
                        {who.steps.map(({ title, text }) => (
                            <div
                                key={title}
                                className="border-t border-hairline pt-8 md:grid md:grid-cols-2 md:gap-x-[clamp(2.5rem,6vw,6rem)]"
                            >
                                <h4 className="font-display text-2xl text-balance text-accent md:col-span-2 md:text-3xl">
                                    {keepShortWords(title)}
                                </h4>
                                <p className="mt-4 font-normal text-pretty md:col-start-2 md:mt-6">
                                    {keepShortWords(text)}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    )
}
