import type { ReactNode } from 'react'
import Icon from './icons/Icon.tsx'

type Props = { href?: string; accent?: boolean; className?: string; children: ReactNode }

export default function ArrowLink({ href, accent = false, className = '', children }: Props) {
    return (
        <a
            href={href}
            className={`group flex items-end justify-between gap-4 border-t-[1.5px] border-current pt-1.5 text-sm font-normal ${className}`}
        >
            {children}
            <Icon
                strokeWidth="1.25"
                className={`size-7 shrink-0 transition-[rotate,color] duration-200 group-hover:rotate-45 ${accent ? 'group-hover:text-accent' : ''}`}
            >
                <path d="M6 18 18 6M8 6h10v10" />
            </Icon>
        </a>
    )
}
