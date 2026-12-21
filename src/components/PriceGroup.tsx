import { keepShortWords } from '../lib/keepShortWords.ts'

type PriceItem = { name: string; price: string; description?: string }

export type Group = { id: string; name: string; note?: string; items: PriceItem[] }

export default function PriceGroup({ id, name, note, items }: Group) {
    return (
        <details id={id} className="accordion group scroll-mt-10 border-b border-hairline">
            <summary className="flex cursor-pointer list-none items-center gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <PlusIcon />
                <span className="font-display text-xl/tight text-pretty lining-nums md:text-2xl/tight">
                    {keepShortWords(name)}
                </span>
            </summary>
            <div className="pb-6 pl-8">
                {note && <p className="text-foreground-muted">{keepShortWords(note)}</p>}
                <dl className={note ? 'mt-4' : undefined}>
                    {items.map((item) => (
                        <div
                            key={item.name}
                            className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-2"
                        >
                            <dt className="font-display text-lg/snug text-pretty md:text-xl/snug">
                                {keepShortWords(item.name)}
                            </dt>
                            <dd className="font-display text-lg/snug whitespace-nowrap lining-nums md:text-xl/snug">
                                {item.price}
                            </dd>
                            {item.description && (
                                <dd className="max-w-[60ch] text-pretty text-foreground-muted max-md:col-span-2">
                                    {keepShortWords(item.description)}
                                </dd>
                            )}
                        </div>
                    ))}
                </dl>
            </div>
        </details>
    )
}

function PlusIcon() {
    return (
        <span aria-hidden="true" className="relative size-4 shrink-0 text-accent">
            <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
            <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current transition-transform duration-500 group-open:rotate-90" />
        </span>
    )
}
