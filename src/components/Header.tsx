import BurgerMenu from './BurgerMenu.tsx'
import SectionLinks from './SectionLinks.tsx'

export default function Header() {
    return (
        <header className="h-[clamp(3rem,15svh,7.5rem)] shrink-0">
            <BurgerMenu />
            <div className="flex justify-center max-md:hidden">
                <SectionLinks className="gap-[clamp(2.5rem,6vw,5.5rem)] text-button font-normal tracking-[0.2em]" />
            </div>
        </header>
    )
}
