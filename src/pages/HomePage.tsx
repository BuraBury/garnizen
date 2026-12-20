import { useTranslation } from 'react-i18next'
import ButtonLink from '../components/ButtonLink.tsx'
import Header from '../components/Header.tsx'
import Logo from '../components/Logo.tsx'
import PriceList from '../components/PriceList.tsx'
import Screen from '../components/Screen.tsx'

export default function HomePage() {
    const { t } = useTranslation()

    return (
        <>
            <Header />
            <main>
                <Screen>
                    <div className="flex grow flex-col items-center pt-[clamp(3rem,15svh,7.5rem)]">
                        <div className="grid w-full grow place-items-center pb-[min(4.5rem,9svh)]">
                            <Logo />
                        </div>
                        <ButtonLink href="#rezerwacja">{t('book')}</ButtonLink>
                    </div>
                    <footer className="mt-7 text-center text-sign-off tracking-[0.32em] uppercase">
                        {t('signOff')}
                    </footer>
                </Screen>
                <div className="px-gutter py-20">
                    <PriceList />
                </div>
            </main>
        </>
    )
}
