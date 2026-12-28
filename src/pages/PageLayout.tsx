import type { ReactNode } from 'react'
import Header from '../components/Header.tsx'
import { useGlideToSections } from '../hooks/useGlideToSections.ts'
import Contact from '../sections/Contact.tsx'

type Props = { startsWithHero?: boolean; ending?: ReactNode; children: ReactNode }

export default function PageLayout({ startsWithHero, ending = <Contact />, children }: Props) {
    useGlideToSections()

    return (
        <>
            <Header startsWithHero={startsWithHero} />
            <main>
                {children}
                {ending}
            </main>
        </>
    )
}
