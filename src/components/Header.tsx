import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import signet from '../assets/signet.png'
import { useLogoPassed } from '../hooks/useLogoPassed.ts'
import BurgerMenu from './BurgerMenu.tsx'
import SectionLinks from './SectionLinks.tsx'

export default function Header() {
    const { t } = useTranslation()
    const header = useRef<HTMLElement>(null)
    const logoPassed = useLogoPassed(header)

    return (
        <header ref={header} className="fixed inset-x-0 top-0 z-10 h-header px-gutter pt-4">
            <div
                aria-hidden="true"
                className={`glass absolute inset-0 -z-10 transition-opacity duration-500 [--glass-fill:--alpha(var(--color-foreground)/8%)] ${logoPassed ? '' : 'opacity-0'}`}
            />
            <a
                href="/#top"
                className={`absolute left-[max(var(--spacing-gutter),calc(50%-36rem))] transition-[opacity,visibility] duration-500 ${logoPassed ? '' : 'invisible opacity-0'}`}
            >
                <img
                    src={signet}
                    alt={t('brand.short')}
                    width={248}
                    height={256}
                    className="h-11 w-auto"
                />
            </a>
            <BurgerMenu />
            <div className="flex justify-center max-md:hidden">
                <SectionLinks className="gap-[clamp(2.5rem,6vw,5.5rem)] text-button font-normal tracking-[0.2em]" />
            </div>
        </header>
    )
}
