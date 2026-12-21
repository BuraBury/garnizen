import type { ReactNode } from 'react'
import { keepShortWords } from '../lib/keepShortWords.ts'
import PhotoPlaceholder from './PhotoPlaceholder.tsx'

type Props = {
    heading: ReactNode
    text: string
    body?: ReactNode
    sticker?: ReactNode
    children?: ReactNode
}

export default function PhotoIntro({ heading, text, body, sticker, children }: Props) {
    return (
        <div className="page-width grid gap-x-column gap-y-8 md:grid-cols-2">
            <div className="md:col-span-2">{heading}</div>
            <div className="relative w-full max-md:order-1 max-md:mt-4 max-md:max-w-108 md:mt-4">
                <PhotoPlaceholder className="aspect-4/5 w-full" />
                {sticker}
            </div>
            <div className="flex max-w-[60ch] flex-col gap-5 md:mt-4">
                <p className="font-display text-2xl text-pretty md:text-3xl md:[text-box:trim-start_cap_alphabetic]">
                    {keepShortWords(text)}
                </p>
                {body}
            </div>
            {children && (
                <div className="mt-4 max-md:order-2 md:col-span-2 md:mt-12">{children}</div>
            )}
        </div>
    )
}
