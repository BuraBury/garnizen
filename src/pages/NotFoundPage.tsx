import { useTranslation } from 'react-i18next'
import ButtonLink from '../components/ButtonLink.tsx'
import Screen from '../components/Screen.tsx'

export default function NotFoundPage() {
    const { t } = useTranslation()

    return (
        <Screen>
            <main className="flex grow flex-col items-center justify-center gap-12 text-center">
                <h1 className="font-display text-display">{t('notFound.title')}</h1>
                <ButtonLink href="/">{t('notFound.backHome')}</ButtonLink>
            </main>
        </Screen>
    )
}
