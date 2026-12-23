import signet from '../assets/signet.webp'
import texts from '../data/texts.json'
import { useHeroPassed } from '../hooks/useHeroPassed.ts'
import { topEdge, useUnderHeader } from '../hooks/useUnderHeader.ts'
import BurgerMenu from './BurgerMenu.tsx'
import SectionLinks from './SectionLinks.tsx'

const hiddenUnlessFocused =
    'not-has-focus-visible:pointer-events-none not-has-focus-visible:opacity-0 noscript:pointer-events-auto! noscript:opacity-100!'

export default function Header({ startsWithHero = false }: { startsWithHero?: boolean }) {
    const heroPassed = useHeroPassed(startsWithHero)
    const isOverClearSection = useUnderHeader('[data-clear-header]', topEdge)
    const glassVisibility = heroPassed
        ? isOverClearSection && 'opacity-0'
        : 'not-group-has-focus-visible:opacity-0'
    const glassFill = useUnderHeader('[data-light]')
        ? '[--glass-fill:--alpha(var(--color-surface)/70%)]'
        : '[--glass-fill:--alpha(var(--color-foreground)/8%)]'

    return (
        <header className="group fixed inset-x-0 top-0 z-10 h-header px-gutter pt-4">
            <div
                aria-hidden="true"
                className={`glass absolute inset-0 -z-10 transition-[opacity,background-color] duration-500 ${glassFill} ${glassVisibility || ''}`}
            />
            <div
                className={`transition-opacity duration-500 ${heroPassed ? '' : hiddenUnlessFocused}`}
            >
                <a
                    href="/#top"
                    className="absolute left-[max(var(--spacing-gutter),calc(50%-var(--container-page)/2))]"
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
            </div>
        </header>
    )
}
