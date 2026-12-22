import type { ReactNode } from 'react'
import { keepShortWords } from '../lib/keepShortWords.ts'

type Props = {
    heading: ReactNode
    text: string
    body: ReactNode
    photo: ReactNode
    sticker?: ReactNode
}

// A landscape photo is too short to sit beside the text until xl, so it stacks under it until then.
export default function PhotoIntro({ heading, text, body, photo, sticker }: Props) {
    return (
        <div className="page-width grid gap-x-column gap-y-8 xl:grid-cols-2">
            <div className="xl:col-span-2">{heading}</div>
            <div className="relative mt-4 -mb-section -ml-bleed max-xl:order-1 max-xl:-mr-bleed">
                {photo}
                {sticker}
            </div>
            <div className="flex max-w-[60ch] flex-col gap-5 xl:mt-4 xl:-mb-section xl:self-start">
                <p className="font-display text-2xl text-pretty md:text-3xl md:[text-box:trim-start_cap_alphabetic]">
                    {keepShortWords(text)}
                </p>
                {body}
            </div>
        </div>
    )
}
