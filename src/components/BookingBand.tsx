import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import BookingLink from './BookingLink.tsx'
import Crown from './Crown.tsx'
import { Section, SectionHeading } from './Section.tsx'

const { question, invitation } = texts.contactTeaser

export default function BookingBand() {
    return (
        <Section id="rezerwacja" className="relative px-gutter pt-crown pb-12 md:pb-16">
            <Crown className="text-hairline" />
            <div className="page-width grid gap-x-column gap-y-6 md:grid-cols-[1fr_15rem] md:items-baseline">
                <div className="md:row-span-2">
                    <SectionHeading>
                        <span className="block text-balance text-accent">
                            {keepShortWords(question)}
                        </span>
                    </SectionHeading>
                </div>
                <p className="font-display text-2xl/snug md:text-3xl/snug">
                    {keepShortWords(invitation)}
                </p>
                <BookingLink className="w-60 md:self-end" />
            </div>
        </Section>
    )
}
