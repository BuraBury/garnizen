import type { ReactNode } from 'react'

type Props = { label: string; icon: ReactNode; onClick: () => void }

export default function IconButton({ label, icon, onClick }: Props) {
    return (
        <button
            type="button"
            aria-label={label}
            onClick={onClick}
            className="-mr-2.5 grid size-11 cursor-pointer place-items-center"
        >
            {icon}
        </button>
    )
}
