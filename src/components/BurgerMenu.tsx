import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import IconButton from './IconButton.tsx'
import MenuIcon from './MenuIcon.tsx'
import SectionLinks from './SectionLinks.tsx'

export default function BurgerMenu() {
    const { t } = useTranslation()
    const menu = useRef<HTMLDialogElement>(null)
    const open = () => menu.current!.showModal()
    const close = () => menu.current!.close()

    return (
        <div className="burger-menu">
            <div className="flex justify-end md:hidden">
                <IconButton label={t('menu.open')} icon={<MenuIcon />} onClick={open} />
            </div>
            <dialog
                ref={menu}
                aria-label={t('menu.label')}
                className="fixed inset-0 z-10 size-full max-h-none max-w-none flex-col items-end overflow-y-auto bg-transparent px-gutter pt-4 pb-8 text-cream not-open:pointer-events-none backdrop:bg-transparent open:flex"
            >
                <div className="glass fixed inset-0 -z-10 opacity-(--menu-open) [--glass-color:var(--color-bordeaux)] [--glass-tint:70%]" />
                <IconButton label={t('menu.close')} icon={<MenuIcon />} onClick={close} />
                <div className="m-auto pb-11 opacity-[calc(var(--menu-open)*4-3)]">
                    <SectionLinks
                        onPick={close}
                        className="flex-col gap-6 text-xl tracking-[0.2em]"
                    />
                </div>
            </dialog>
        </div>
    )
}
