import type { ReactNode } from 'react'
import { heroField } from '../data/glows.ts'
import GrainGradient from './GrainGradient.tsx'

export default function Screen({ children }: { children: ReactNode }) {
    return (
        <div className="relative isolate flex min-h-svh flex-col px-gutter pt-4 pb-8">
            <GrainGradient field={heroField} />
            {children}
        </div>
    )
}
