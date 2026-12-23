import type { ReactNode } from 'react'

type Props = { sidebar: ReactNode; sidebarClassName?: string; children: ReactNode }

export default function SidebarLayout({ sidebar, sidebarClassName = '', children }: Props) {
    return (
        <div className="page-width grid gap-x-column gap-y-8 md:gap-y-12 md:grid-cols-[3fr_7fr]">
            <div
                className={`md:self-start md:top-[calc(var(--spacing-header)+2.5rem)] md:[@media(min-height:54rem)]:sticky ${sidebarClassName}`}
            >
                {sidebar}
            </div>
            {children}
        </div>
    )
}
