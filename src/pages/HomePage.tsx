import { useTranslation } from 'react-i18next'
import ButtonLink from '../components/ButtonLink.tsx'
import Header from '../components/Header.tsx'
import Logo from '../components/Logo.tsx'
import Screen from '../components/Screen.tsx'

export default function HomePage() {
    const { t } = useTranslation()

    return (
        <Screen>
            <Header />
            <main className="flex grow flex-col items-center">
                <div className="grid w-full grow place-items-center pb-[min(4.5rem,9svh)]">
                    <Logo />
                </div>
                <ButtonLink href="#rezerwacja">{t('home.book')}</ButtonLink>
            </main>
            <footer className="mt-7 text-center text-sign-off tracking-[0.32em] uppercase">
                {t('signOff')}
            </footer>
        </Screen>
    )
}
