import ButtonLink from '../components/ButtonLink.tsx'
import Screen from '../components/Screen.tsx'
import { marsalaField } from '../data/glows.ts'
import texts from '../data/texts.json'

export default function NotFoundPage() {
    return (
        <Screen field={marsalaField}>
            <main className="flex grow flex-col items-center justify-center gap-12 text-center">
                <h1 className="font-display text-display">{texts.notFound.title}</h1>
                <ButtonLink href="/">{texts.notFound.backHome}</ButtonLink>
            </main>
        </Screen>
    )
}
