import type { ReactNode } from 'react'
import studioRoom from '../assets/studio-room.jpg'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import Crown from './Crown.tsx'

type Props = {
    heading: ReactNode
    lead: string
    paragraphs?: string[]
    crownClassName?: string
    sticker?: ReactNode
    children?: ReactNode
}

// A landscape photo is too short to sit beside the text until xl, so it stacks under it until then.
export default function PhotoIntro({
    heading,
    lead,
    paragraphs = [],
    crownClassName = 'text-hairline',
    sticker,
    children,
}: Props) {
    return (
        <div className="relative @container px-gutter py-section">
            <Crown className={crownClassName} />
            <div className="page-width grid gap-x-column gap-y-8 xl:grid-cols-2">
                <div className="xl:col-span-2">{heading}</div>
                <div className="relative mt-4 -mb-section -ml-bleed max-xl:order-1 max-xl:-mr-bleed">
                    <img
                        src={studioRoom}
                        alt={texts.about.photoAlt}
                        width={1581}
                        height={995}
                        className="h-auto min-h-full w-full object-cover object-[56%_50%]"
                    />
                    {sticker}
                </div>
                <div className="flex max-w-[60ch] flex-col gap-5 xl:mt-4 xl:-mb-section xl:self-start">
                    <p className="font-display text-2xl text-pretty md:text-3xl md:[text-box:trim-start_cap_alphabetic]">
                        {keepShortWords(lead)}
                    </p>
                    {paragraphs.map((paragraph) => (
                        <p key={paragraph} className="font-normal text-pretty">
                            {keepShortWords(paragraph)}
                        </p>
                    ))}
                    {children}
                </div>
            </div>
        </div>
    )
}
