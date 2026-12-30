import type { ReactNode } from 'react'
import { keepShortWords } from '../lib/keepShortWords.ts'
import { keepTitleInView } from '../lib/keepTitleInView.ts'

type Props = { id?: string; name: string; title: string; flush?: boolean; children: ReactNode }

// A fixed fade distance, because an open item can be taller than the screen and would stay faded.
export default function Accordion({ id, name, title, flush = false, children }: Props) {
    return (
        <details
            id={id}
            name={name}
            onToggle={({ currentTarget }) => currentTarget.open && keepTitleInView(currentTarget)}
            className="accordion rise group border-b border-rule [animation-range:entry_entry_10rem]"
        >
            <summary className="flex cursor-pointer list-none items-center gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <PlusIcon />
                <span className="font-display text-xl/tight text-pretty lining-nums">
                    {keepShortWords(title)}
                </span>
            </summary>
            <div className={`pb-6 ${flush ? '' : 'pl-8'}`}>{children}</div>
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
