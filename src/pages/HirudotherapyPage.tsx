import ArrowLink from '../components/ArrowLink.tsx'
import Crown from '../components/Crown.tsx'
import Header from '../components/Header.tsx'
import PhotoIntro from '../components/PhotoIntro.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import Contact from '../sections/Contact.tsx'

const { heading, lead, intro, saliva, indications, contraindications, aftercare, price } =
    texts.hirudotherapy

const treatmentPrice = texts.prices.groups
    .flatMap((group) => group.items)
    .find((item) => item.name === heading)?.price

export default function HirudotherapyPage() {
    return (
        <>
            <Header alwaysShowLogo />
            <main>
                <Intro />
                <Saliva />
                <Conditions />
                <Aftercare />
                <Contact />
            </main>
        </>
    )
}

function Intro() {
    return (
        <section
            aria-labelledby="hirudoterapia"
            className="bg-surface px-gutter pt-[calc(var(--spacing-header)+3rem)] pb-section"
        >
            <PhotoIntro
                heading={
                    <h1 id="hirudoterapia" className="font-display text-display text-accent">
                        {heading}
                    </h1>
                }
                text={lead}
                body={
                    <>
                        {intro.map((paragraph) => (
                            <p key={paragraph} className="font-normal text-pretty">
                                {keepShortWords(paragraph)}
                            </p>
                        ))}
                        {treatmentPrice && (
                            <dl className="mt-3 flex items-baseline justify-between gap-6 border-t border-hairline pt-4">
                                <dt className="text-xs tracking-[0.32em] uppercase">{price}</dt>
                                <dd className="font-display text-3xl lining-nums">
                                    {treatmentPrice}
                                </dd>
                            </dl>
                        )}
                        <ArrowLink href="#kontakt" className="mt-5 w-60 [&:hover_svg]:text-accent">
                            {texts.book}
                        </ArrowLink>
                    </>
                }
            />
        </section>
    )
}

function Saliva() {
    return (
        <Section
            id="slina"
            light
            className="relative bg-foreground px-gutter py-section text-surface"
        >
            <Crown className="absolute inset-x-0 top-0 text-card-linen" />
            <div className="page-width">
                <SectionHeading>{saliva.heading}</SectionHeading>
                <dl className="mt-12 grid gap-x-column gap-y-8 md:grid-cols-2 lg:grid-cols-3">
                    {saliva.items.map(({ name, text }) => (
                        <div
                            key={name}
                            className="rise border-t border-surface/25 pt-5 first:border-t-0 first:pt-0 md:nth-2:border-t-0 md:nth-2:pt-0 lg:nth-3:border-t-0 lg:nth-3:pt-0"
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

function Conditions() {
    return (
        <div className="relative px-gutter py-section">
            <Crown className="absolute inset-x-0 top-0 text-hairline" />
            <div className="page-width grid gap-x-column gap-y-section md:grid-cols-2">
                {[
                    { id: 'wskazania', ...indications },
                    { id: 'przeciwwskazania', ...contraindications },
                ].map(({ id, heading, items }) => (
                    <Section key={id} id={id}>
                        <SectionHeading>
                            <span className="text-accent">{heading}</span>
                        </SectionHeading>
                        <ul className="mt-10">
                            {items.map((item) => (
                                <li
                                    key={item}
                                    className="rise border-t border-hairline py-3 font-normal text-pretty"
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

function Aftercare() {
    return (
        <Section
            id="po-zabiegu"
            light
            className="relative bg-card-linen px-gutter py-16 text-surface md:py-20"
        >
            <div className="page-width">
                <SectionHeading>{aftercare.heading}</SectionHeading>
                <ol className="mt-8 gap-x-column md:columns-2">
                    {aftercare.items.map((item, index) => (
                        <li
                            key={item}
                            className="rise mb-4 flex break-inside-avoid gap-5 last:mb-0"
                        >
                            <span
                                aria-hidden="true"
                                className="grid size-10 shrink-0 place-items-center rounded-full border border-current font-display text-lg lining-nums"
                            >
                                {index + 1}
                            </span>
                            <p className="pt-1.5 font-normal text-pretty">{keepShortWords(item)}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </Section>
    )
}
