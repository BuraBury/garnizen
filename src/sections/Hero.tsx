import Logo from '../components/Logo.tsx'
import Screen from '../components/Screen.tsx'
import ScrollHint from '../components/ScrollHint.tsx'
import { heroField } from '../data/glows.ts'
import texts from '../data/texts.json'

const label =
    'text-sign-off font-normal tracking-[0.2em] text-porcelain uppercase md:text-button lg:px-6'

export default function Hero() {
    const { tagline, signOff } = texts.hero

    return (
        <div id="hero">
            <Screen field={heroField}>
                <p
                    lang="en"
                    className={`grid h-11 content-center items-center gap-y-1 sm:grid-cols-[1fr_auto_1fr] ${label}`}
                >
                    {tagline.map((text) => (
                        <span key={text}>{text}</span>
                    ))}
                </p>
                <div className="hero-logo grid grow place-items-center motion-safe:animate-logo-in">
                    <Logo />
                </div>
                <footer className={`relative mt-auto grid grid-cols-[1fr_auto_1fr] ${label}`}>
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
