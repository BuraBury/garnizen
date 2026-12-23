import type { ReactNode } from 'react'
import type { GlowField } from '../data/glows.ts'
import GrainGradient from './GrainGradient.tsx'

type Props = { field: GlowField; children: ReactNode }

export default function Screen({ field, children }: Props) {
    return (
        <div className="relative isolate min-h-(--screen-height)">
            <GrainGradient field={field} />
            <div className="flex min-h-svh flex-col px-gutter pt-4 pb-8">{children}</div>
        </div>
    )
}
