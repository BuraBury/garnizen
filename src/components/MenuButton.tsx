const line =
    'origin-center [transform-box:fill-box] translate-y-[calc(min(var(--menu-open)*2,1)*var(--to-middle))] rotate-[calc(max(var(--menu-open)*2-1,0)*var(--turn))]'

type Props = { label: string; onClick: () => void }

export default function MenuButton({ label, onClick }: Props) {
    return (
        <button
            type="button"
            aria-label={label}
            onClick={onClick}
            className="-mr-2.5 grid size-11 cursor-pointer place-items-center"
        >
            <svg
                aria-hidden="true"
                width="26"
                height="12"
                viewBox="0 0 26 12"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                className="overflow-visible"
            >
                <path d="M25 1h-24" className={`${line} [--to-middle:5px] [--turn:45deg]`} />
                <path
                    d="M25 11h-24"
                    strokeDasharray="24"
                    className={`${line} [stroke-dashoffset:calc(6px-var(--menu-open)*6px)] [--to-middle:-5px] [--turn:-45deg]`}
                />
            </svg>
        </button>
    )
}
