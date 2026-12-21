import type { ReactNode } from 'react'
import { keepShortWords } from '../lib/keepShortWords.ts'
import PhotoPlaceholder from './PhotoPlaceholder.tsx'

type Props = {
    heading: ReactNode
    text: string
    body?: ReactNode
    photo?: ReactNode
    sticker?: ReactNode
    children?: ReactNode
}

// A landscape photo is too short to sit beside the text until xl, so it stacks under it until then.
const photoLayout = {
    grid: 'xl:grid-cols-2',
    heading: 'xl:col-span-2',
    frame: '-mb-section -ml-bleed self-end max-xl:order-1 max-xl:-mr-bleed',
    text: 'xl:mt-4 xl:-mb-section xl:self-start',
    rest: 'max-xl:order-2 xl:col-span-2 xl:mt-12',
}

const placeholderLayout = {
    grid: 'md:grid-cols-2',
    heading: 'md:col-span-2',
    frame: 'w-full max-md:order-1 max-md:max-w-108',
    text: 'md:mt-4',
    rest: 'max-md:order-2 md:col-span-2 md:mt-12',
}

export default function PhotoIntro({ heading, text, body, photo, sticker, children }: Props) {
    const layout = photo ? photoLayout : placeholderLayout

    return (
        <div className={`page-width grid gap-x-column gap-y-8 ${layout.grid}`}>
            <div className={layout.heading}>{heading}</div>
            <div className={`relative mt-4 ${layout.frame}`}>
                {photo ?? <PhotoPlaceholder className="aspect-4/5 w-full" />}
                {sticker}
            </div>
            <div className={`flex max-w-[60ch] flex-col gap-5 ${layout.text}`}>
                <p className="font-display text-2xl text-pretty md:text-3xl md:[text-box:trim-start_cap_alphabetic]">
                    {keepShortWords(text)}
                </p>
                {body}
            </div>
            {children && <div className={`mt-4 ${layout.rest}`}>{children}</div>}
        </div>
    )
}
