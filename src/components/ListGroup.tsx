import type { ReactNode } from 'react'

type Props = { id: string; name: string; children: ReactNode }

export default function ListGroup({ id, name, children }: Props) {
    return (
        <section id={id} aria-labelledby={`${id}-name`} className="scroll-mt-10">
            <h3
                id={`${id}-name`}
                className="text-button font-normal text-marker tracking-[0.2em] text-balance uppercase"
            >
                {name}
            </h3>
            {children}
        </section>
    )
}
