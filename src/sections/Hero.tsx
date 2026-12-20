import ButtonLink from '../components/ButtonLink.tsx'
import Logo from '../components/Logo.tsx'
import Screen from '../components/Screen.tsx'
import texts from '../data/texts.json'

export default function Hero() {
    return (
        <Screen>
            <div className="flex grow flex-col items-center pt-[clamp(3rem,15svh,7.5rem)]">
                <div className="grid w-full grow place-items-center pb-[min(4.5rem,9svh)]">
                    <Logo />
                </div>
                <ButtonLink href="#rezerwacja">{texts.book}</ButtonLink>
            </div>
            <footer className="mt-7 text-center text-sign-off tracking-[0.32em] uppercase">
                {texts.signOff}
            </footer>
        </Screen>
    )
}
