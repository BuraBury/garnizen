import type { ReactNode } from 'react'
import { keepShortWords } from '../lib/keepShortWords.ts'
import PhotoPlaceholder from './PhotoPlaceholder.tsx'

const layouts = {
    // A landscape photo is too short to sit beside the text until xl, so it stacks under it until then.
    landscape: {
        grid: 'xl:grid-cols-2',
        heading: 'xl:col-span-2',
        frame: '-mb-section -ml-bleed self-end max-xl:order-1 max-xl:-mr-bleed',
        text: 'xl:mt-4 xl:-mb-section xl:self-start',
        rest: 'max-xl:order-2 xl:col-span-2 xl:mt-12',
    },
    portrait: {
        grid: 'md:grid-cols-2',
        heading: 'md:col-span-2',
        frame: '-ml-bleed max-md:order-1 max-md:-mr-bleed',
        text: 'md:mt-4',
        rest: 'max-md:order-2 md:col-span-2 md:mt-12',
    },
    inset: {
        grid: 'md:grid-cols-2',
        heading: 'md:col-span-2',
        frame: 'w-full max-md:order-1 max-md:max-w-108',
        text: 'md:mt-4',
        rest: 'max-md:order-2 md:col-span-2 md:mt-12',
    },
}

type Props = {
    heading: ReactNode
    text: string
    body?: ReactNode
    photo?: ReactNode
    layout?: keyof typeof layouts
    sticker?: ReactNode
    children?: ReactNode
}

export default function PhotoIntro({
    heading,
    text,
    body,
    photo,
    layout = 'inset',
    sticker,
    children,
}: Props) {
    const classes = layouts[layout]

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
            {children && <div className={`mt-4 ${classes.rest}`}>{children}</div>}
        </div>
    )
}
