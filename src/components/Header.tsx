import { useTranslation } from 'react-i18next'
import signet from '../assets/signet.png'
import MenuIcon from './MenuIcon.tsx'

export default function Header() {
    const { t } = useTranslation()

    return (
        <header className="relative flex h-30 justify-center pt-6">
            <img
                src={signet}
                alt={t('brand')}
                width={248}
                height={256}
                className="h-15 w-auto self-start"
            />
            <button
                type="button"
                aria-label={t('menu')}
                className="absolute top-0 -right-2.5 grid size-11 cursor-pointer place-items-center"
            >
                <MenuIcon />
            </button>
        </header>
    )
}
