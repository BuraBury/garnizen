import Logo from '../components/Logo.tsx'
import Screen from '../components/Screen.tsx'
import ScrollHint from '../components/ScrollHint.tsx'
import { heroField } from '../data/glows.ts'
import texts from '../data/texts.json'

const label =
    'text-sign-off font-normal tracking-[0.2em] text-porcelain uppercase md:px-6 md:text-button'

export default function Hero() {
    const { tagline, signOff } = texts.hero

    return (
        <div id="hero">
            <Screen field={heroField}>
                <p lang="en" className={`flex justify-between gap-4 pt-4 ${label}`}>
                    {tagline.map((text) => (
                        <span key={text} className="last:text-right">
                            {text}
                        </span>
                    ))}
                </p>
                <div className="grid grow place-items-center motion-safe:animate-logo-in">
                    <Logo />
                </div>
                <footer className={`relative grid grid-cols-[1fr_auto_1fr] ${label}`}>
                    <ScrollHint />
                    {signOff.map((text) => (
                        <span key={text} className="last:text-right">
                            {text}
                        </span>
                    ))}
                </footer>
            </Screen>
        </div>
    )
}
