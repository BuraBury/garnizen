import type { ReactNode } from 'react'
import { keepShortWords } from '../lib/keepShortWords.ts'

type Props = { name: string; title: string; children: ReactNode }

export default function Accordion({ name, title, children }: Props) {
    return (
        <details name={name} className="accordion group border-b border-rule">
            <summary className="flex cursor-pointer list-none items-center gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <PlusIcon />
                <span className="font-display text-xl/tight text-pretty lining-nums">
                    {keepShortWords(title)}
                </span>
            </summary>
            <div className="pb-6 pl-8">{children}</div>
        </details>
    )
}

function PlusIcon() {
    return (
        <span aria-hidden="true" className="relative size-4 shrink-0 text-marker">
            <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
            <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current transition-transform duration-500 group-open:rotate-90" />
        </span>
    )
}
