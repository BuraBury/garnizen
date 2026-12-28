import studioRoom from '../assets/studio-room.jpg'
import texts from '../data/texts.json'
import { openArchOnArrival } from '../lib/archEntrance.ts'
import { keepShortWords } from '../lib/keepShortWords.ts'
import BookingLink from './BookingLink.tsx'
import Cornice from './Cornice.tsx'
import GoldWordmark from './GoldWordmark.tsx'
import Wordmark from './Wordmark.tsx'

export default function ArchEntrance({ className }: { className: string }) {
    const { heading, subtitle, photoAlt, lead, details } = texts.about

    return (
        <div className={`arch-entrance ${className}`}>
            <div ref={openArchOnArrival} className="arch-stage">
                <div className="arch-scene">
                    <img
                        src={studioRoom}
                        alt={photoAlt}
                        width={1581}
                        height={995}
                        className="arch-room"
                    />
                    <div aria-hidden="true" className="arch-shade-menu" />
                    <div aria-hidden="true" className="arch-shade-edge" />
                </div>
                <div className="arch-wall" />
                <div className="arch-panel">
                    <Cornice className="arch-cornice text-copper" />
                </div>
                <div className="arch-text">
                    <p className="arch-details text-sm font-normal tracking-[0.32em] text-accent uppercase">
                        {subtitle}
                    </p>
                    <h2 className="arch-logo">
                        <Wordmark alt={heading} />
                        <GoldWordmark alt="" className="arch-logo-gold" />
                    </h2>
                    <div className="arch-details arch-body">
                        <p className="arch-lead font-display text-pretty">{keepShortWords(lead)}</p>
                        <p className="arch-copy text-pretty text-foreground-muted">
                            {keepShortWords(details)}
                        </p>
                        <BookingLink className="mt-2 w-60" />
                    </div>
                </div>
            </div>
        </div>
    )
}
