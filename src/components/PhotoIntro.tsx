import type { ReactNode } from 'react'
import { keepShortWords } from '../lib/keepShortWords.ts'
import PhotoPlaceholder from './PhotoPlaceholder.tsx'

const layouts = {
    // A landscape photo is too short to sit beside the text until xl, so it stacks under it until then.
    landscape: {
        grid: 'xl:grid-cols-2',
        heading: 'xl:col-span-2',
        frame: '-mb-section -ml-bleed max-xl:order-1 max-xl:-mr-bleed',
        text: 'xl:mt-4 xl:-mb-section xl:self-start',
    },
    inset: {
        grid: 'md:grid-cols-2',
        heading: 'md:col-span-2',
        frame: 'w-full max-md:order-1 max-md:max-w-108',
        text: 'md:mt-4',
    },
}

type Props = {
    heading: ReactNode
    text: string
    body?: ReactNode
    photo?: ReactNode
    sticker?: ReactNode
}

export default function PhotoIntro({ heading, text, body, photo, sticker }: Props) {
    const classes = photo ? layouts.landscape : layouts.inset

    return (
        <div className={`page-width grid gap-x-column gap-y-8 ${classes.grid}`}>
            <div className={classes.heading}>{heading}</div>
            <div className={`relative mt-4 ${classes.frame}`}>
                {photo ?? <PhotoPlaceholder className="aspect-4/5 w-full" />}
                {sticker}
            </div>
            <div className={`flex max-w-[60ch] flex-col gap-5 ${classes.text}`}>
                <p className="font-display text-2xl text-pretty md:text-3xl md:[text-box:trim-start_cap_alphabetic]">
                    {keepShortWords(text)}
                </p>
                {body}
            </div>
        </div>
    )
}
