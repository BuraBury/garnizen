import type { ReactNode } from 'react'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import Icon from './icons/Icon.tsx'

const looks: { background: string; drawing: ReactNode }[] = [
    { background: 'bg-card-linen', drawing: <SoundWaves /> },
    { background: 'bg-card-rose', drawing: <Eye /> },
    { background: 'bg-dusty-pink', drawing: <JoinedCircles /> },
]

export default function StepArches() {
    return (
        <div
            data-light
            className="mx-auto grid max-w-336 text-center text-surface lg:grid-cols-3 lg:gap-6"
        >
            {texts.about.who.steps.map(({ title, text }, index) => {
                const { background, drawing } = looks[index]!

                return (
                    <div
                        key={title}
                        className={`rise flex flex-col items-center px-gutter py-12 lg:rounded-t-full lg:pt-16 xl:px-8 ${background}`}
                    >
                        <Icon viewBox="0 0 96 96" strokeWidth="1.5" className="size-22">
                            {drawing}
                        </Icon>
                        <h4 className="mt-5 font-display text-5xl md:text-[3.5rem]/none">
                            {title}
                        </h4>
                        <p className="mt-5 max-w-md font-normal text-pretty">
                            {keepShortWords(text)}
                        </p>
                    </div>
                )
            })}
        </div>
    )
}

function SoundWaves() {
    return (
        <>
            <path d="M48 64a16 16 0 0 1 0-32M48 90a42 42 0 0 1 0-84" />
            <circle cx="48" cy="48" r="3" fill="currentColor" />
        </>
    )
}

function Eye() {
    return (
        <>
            <path d="M4 48Q48 4 92 48Q48 92 4 48Z" />
            <circle cx="48" cy="48" r="20" />
            <circle cx="48" cy="48" r="7" />
        </>
    )
}

function JoinedCircles() {
    return (
        <>
            <circle cx="34" cy="48" r="28" />
            <circle cx="62" cy="48" r="28" />
            <path d="M48 24V72" />
        </>
    )
}
