import type { ReactNode } from 'react'
import Header from '../components/Header.tsx'
import { useGlideToSections } from '../hooks/useGlideToSections.ts'
import Contact from '../sections/Contact.tsx'

type Props = { alwaysShowLogo?: boolean; children: ReactNode }

export default function PageLayout({ alwaysShowLogo, children }: Props) {
    useGlideToSections()

    return (
        <>
            <Header alwaysShowLogo={alwaysShowLogo} />
            <main>
                {children}
                <Contact />
            </main>
        </>
    )
}
