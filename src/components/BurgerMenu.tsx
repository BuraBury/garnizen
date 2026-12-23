import { useRef } from 'react'
import texts from '../data/texts.json'
import MenuButton from './MenuButton.tsx'
import SectionLinks from './SectionLinks.tsx'

export default function BurgerMenu({ onDesktop = false }: { onDesktop?: boolean }) {
    const menu = useRef<HTMLDialogElement>(null)
    const open = () => {
        menu.current!.showModal()
        menu.current!.focus()
    }
    const close = () => menu.current!.close()

    return (
        <div className="burger-menu">
            <div
                className={`absolute right-gutter z-1 flex transition-[opacity,visibility] duration-500 lg:right-12 noscript:lg:hidden ${onDesktop ? '' : 'lg:invisible lg:opacity-0'}`}
            >
                <MenuButton label={texts.menu.open} onClick={open} />
            </div>
            <dialog
                ref={menu}
                aria-label={texts.menu.label}
                tabIndex={-1}
                className="fixed inset-0 z-10 size-full max-h-none max-w-none flex-col items-end overflow-y-auto bg-transparent px-gutter lg:px-12 pt-4 pb-8 text-foreground outline-none not-open:pointer-events-none backdrop:bg-transparent open:flex"
            >
                <div className="glass fixed inset-0 -z-10 opacity-(--menu-open) [--glass-fill:--alpha(var(--color-surface)/70%)]" />
                <MenuButton label={texts.menu.close} onClick={close} />
                <div className="my-auto w-full pb-11 opacity-[calc(var(--menu-open)*4-3)]">
                    <SectionLinks
                        onPick={close}
                        className="flex-col items-start text-[2.5rem] leading-tight font-normal [&_a]:py-1 [&_a]:after:inset-x-0 [&_a]:after:bottom-0 [&_a]:after:h-0.5 [&_a]:after:w-auto [&_a]:after:translate-x-0"
                    />
                </div>
            </dialog>
        </div>
    )
}
