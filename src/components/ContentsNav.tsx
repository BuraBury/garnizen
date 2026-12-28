type Props = {
    label: string
    items: { id: string; name: string }[]
    activeHref?: string
    className?: string
}

export default function ContentsNav({ label, items, activeHref, className }: Props) {
    return (
        <nav aria-label={label} className={className}>
            <ul>
                {items.map(({ id, name }) => (
                    <li key={id}>
                        <a
                            href={`#${id}`}
                            aria-current={`#${id}` === activeHref ? 'location' : undefined}
                            className="relative block py-1.5 text-link transition-colors duration-600 before:absolute before:top-1/2 before:-left-3.5 before:size-1 before:-translate-y-1/2 before:rounded-full before:bg-current before:opacity-0 before:transition-opacity before:duration-600 hover:text-link-hover hover:duration-100 aria-[current]:text-link-hover aria-[current]:before:opacity-100"
                        >
                            {name}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
