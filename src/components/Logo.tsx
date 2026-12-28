import signet from '../assets/signet-gold.webp'
import texts from '../data/texts.json'
import GoldWordmark from './GoldWordmark.tsx'

export default function Logo() {
    return (
        <div className="hero-logo">
            <h1>
                <a href="#o-gabinecie" data-plays-arch className="block">
                    <img src={signet} alt="" width={496} height={512} className="hero-signet" />
                    <GoldWordmark alt={texts.brand.full} className="hero-wordmark" />
                </a>
            </h1>
            <p className="hero-values">
                <span className="gold-text">{texts.hero.values}</span>
            </p>
        </div>
    )
}
