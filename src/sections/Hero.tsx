import Logo from '../components/Logo.tsx'
import PhoneButton from '../components/PhoneButton.tsx'
import Screen from '../components/Screen.tsx'
import ScrollHint from '../components/ScrollHint.tsx'
import { heroField } from '../data/glows.ts'

export default function Hero() {
    return (
        <div id="hero">
            <Screen field={heroField}>
                <div className="hero-stage grid grow place-items-center pt-17 pb-[12svh] arch:py-6 motion-safe:animate-logo-in">
                    <Logo />
                </div>
                <div className="relative mt-auto mb-[6svh] flex justify-center text-porcelain motion-safe:animate-phone-in">
                    <ScrollHint />
                    <PhoneButton />
                </div>
            </Screen>
        </div>
    )
}
