type Props = { number: number | string; className: string }

export default function NumberBadge({ number, className }: Props) {
    return (
        <span
            aria-hidden="true"
            className={`grid shrink-0 place-items-center rounded-full border border-current font-display lining-nums ${className}`}
        >
            {number}
        </span>
    )
}
