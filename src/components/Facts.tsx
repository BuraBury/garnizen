import { keepShortWords } from '../lib/keepShortWords.ts'
import { Section, SectionHeading } from './Section.tsx'

type Props = { id: string; heading: string; items: { name: string; text: string }[] }

export default function Facts({ id, heading, items }: Props) {
    const isLong = items.length > 9

    return (
        <Section
            id={id}
            light
            className="bg-foreground px-gutter py-12 text-surface md:py-20 lg:py-[clamp(1.5rem,5svh,4rem)]"
        >
            <div className="page-width">
                <SectionHeading>{heading}</SectionHeading>
                <dl
                    className={`mt-6 grid grid-cols-[2fr_3fr] gap-x-4 md:mt-8 lg:mt-[clamp(0.75rem,3svh,2.5rem)] lg:grid-cols-3 lg:gap-x-column lg:gap-y-[clamp(0.5rem,1.6svh,1.5rem)] ${isLong ? 'short:grid-cols-4' : ''}`}
                >
                    {items.map(({ name, text }) => (
                        <div
                            key={name}
                            className={`rise col-span-full grid grid-cols-subgrid items-baseline border-t border-surface/25 py-2.5 first:border-t-0 first:pt-0 lg:col-auto lg:block lg:pt-[clamp(0.5rem,1.6svh,1.25rem)] lg:pb-0 lg:nth-2:border-t-0 lg:nth-2:pt-0 lg:nth-3:border-t-0 lg:nth-3:pt-0 ${isLong ? 'short:nth-4:border-t-0 short:nth-4:pt-0' : ''}`}
                        >
                            <dt className="font-display text-xl/tight lg:text-[clamp(1.5rem,3.4svh,1.875rem)]/tight">
                                {name}
                            </dt>
                            <dd className="font-normal leading-snug text-pretty lg:mt-1">
                                {keepShortWords(text)}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </Section>
    )
}
