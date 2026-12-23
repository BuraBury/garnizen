import { useRef } from 'react'
import signet from '../assets/signet.webp'
import texts from '../data/texts.json'
import { useLogoPassed } from '../hooks/useLogoPassed.ts'
import { topEdge, useUnderHeader } from '../hooks/useUnderHeader.ts'
import BurgerMenu from './BurgerMenu.tsx'
import SectionLinks from './SectionLinks.tsx'

export default function Header({ alwaysShowLogo = false }: { alwaysShowLogo?: boolean }) {
    const header = useRef<HTMLElement>(null)
    const logoPassed = useLogoPassed(header) || alwaysShowLogo
    const isOverClearSection = useUnderHeader('[data-clear-header]', topEdge)
    const showGlass = logoPassed && !isOverClearSection
    const glassFill = useUnderHeader('[data-light]')
        ? '[--glass-fill:--alpha(var(--color-surface)/70%)]'
        : '[--glass-fill:--alpha(var(--color-foreground)/8%)]'

    return (
        <header ref={header} className="fixed inset-x-0 top-0 z-10 h-header px-gutter pt-4">
            <div
                aria-hidden="true"
                className={`glass absolute inset-0 -z-10 transition-[opacity,background-color] duration-500 ${glassFill} ${showGlass ? '' : 'opacity-0'}`}
            />
            <a
                href="/#top"
                className={`absolute left-[max(var(--spacing-gutter),calc(50%-var(--container-page)/2))] transition-[opacity,visibility] duration-500 ${logoPassed ? '' : 'invisible opacity-0'}`}
            >
                <img
                    src={signet}
                    alt={texts.brand.short}
                    width={248}
                    height={256}
                    className="h-11 w-auto"
                />
            </a>
            <BurgerMenu />
            <div className="flex justify-center max-lg:hidden">
                <SectionLinks className="items-center gap-[clamp(2.5rem,4.5vw,5.5rem)] text-button font-normal tracking-[0.2em]" />
            </div>
        </header>
    )
}
