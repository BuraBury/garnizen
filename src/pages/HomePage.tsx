import { useTranslation } from 'react-i18next'
import ButtonLink from '../components/ButtonLink.tsx'
import Header from '../components/Header.tsx'
import Screen from '../components/Screen.tsx'

export default function HomePage() {
    const { t } = useTranslation()

    return (
        <Screen>
            <Header />
            <main className="flex grow flex-col items-center justify-end gap-12 text-center">
                <h1 className="font-display text-display whitespace-pre-line">
                    {t('home.tagline')}
                </h1>
                <ButtonLink href="#rezerwacja">{t('home.book')}</ButtonLink>
            </main>
            <footer className="mt-7 text-center text-sign-off tracking-[0.32em] uppercase">
                {t('signOff')}
            </footer>
        </Screen>
    )
}
