type Props = { label: string; items: { id: string; name: string }[]; className?: string }

export default function ContentsNav({ label, items, className }: Props) {
    return (
        <nav aria-label={label} className={className}>
            <ul>
                {items.map(({ id, name }) => (
                    <li key={id}>
                        <a
                            href={`#${id}`}
                            className="block py-1.5 text-link transition-colors duration-600 hover:text-link-hover hover:duration-100"
                        >
                            {name}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
