import { keepShortWords } from '../lib/keepShortWords.ts'
import { stillGradient } from '../lib/stillGradient.ts'

type Props = { number: number; name: string; description: string; look: string }

export default function TreatmentCard({ number, name, description, look }: Props) {
    return (
        <li
            className={`relative flex min-h-136 px-gutter py-10 md:py-14 [@media(min-height:40rem)]:sticky [@media(min-height:40rem)]:top-header ${look}`}
        >
            <div className="page-width flex flex-col gap-8 md:flex-row md:justify-between md:gap-16">
                <div className="md:max-w-md">
                    <span
                        aria-hidden="true"
                        className="grid size-12 place-items-center rounded-full border border-current font-display text-xl lining-nums"
                    >
                        {number}
                    </span>
                    <h3 className="mt-5 font-display text-4xl text-balance md:text-5xl">{name}</h3>
                    <p className="mt-5 font-normal text-pretty md:mt-8">
                        {keepShortWords(description)}
                    </p>
                </div>
                <div
                    aria-hidden="true"
                    className="min-h-40 grow md:aspect-square md:max-w-108 md:basis-2/5 md:grow-0 md:self-start"
                    style={{ background: stillGradient }}
                />
            </div>
        </li>
    )
}
