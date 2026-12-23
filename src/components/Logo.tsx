import signet from '../assets/signet.webp'
import wordmark from '../assets/wordmark.webp'
import texts from '../data/texts.json'

export default function Logo() {
    return (
        <h1 id="logo" className="w-[min(100%,62svh,clamp(18.75rem,10rem+35vw,30rem))]">
            <a href="#o-gabinecie" data-plays-arch className="flex flex-col items-center gap-7">
                <img src={signet} alt="" width={248} height={256} className="h-auto w-4/15" />
                <img
                    src={wordmark}
                    alt={texts.brand.full}
                    width={1640}
                    height={387}
                    className="h-auto w-full"
                />
            </a>
        </h1>
    )
}
