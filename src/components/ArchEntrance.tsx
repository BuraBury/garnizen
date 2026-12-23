import studioRoom from '../assets/studio-room.jpg'
import texts from '../data/texts.json'
import { openArchOnArrival } from '../lib/archEntrance.ts'
import { keepShortWords } from '../lib/keepShortWords.ts'
import BookingLink from './BookingLink.tsx'
import Cornice from './Cornice.tsx'

export default function ArchEntrance({ className }: { className: string }) {
    const { heading, subtitle, photoAlt, lead, details } = texts.about

    return (
        <div className={`arch-entrance ${className}`}>
            <div ref={openArchOnArrival} className="arch-stage">
                <div data-clear-header className="arch-clear-header" />
                <img
                    src={studioRoom}
                    alt={photoAlt}
                    width={1581}
                    height={995}
                    className="arch-room"
                />
                <div aria-hidden="true" className="arch-shade-menu" />
                <div aria-hidden="true" className="arch-shade-title" />
                <div aria-hidden="true" className="arch-shade-edge" />
                <div className="arch-panel">
                    <div className="arch-panel-content">
                        <Cornice className="arch-cornice text-copper" />
                    </div>
                </div>
                <div className="arch-wall" />
                <Cornice className="arch-cornice arch-wall-cornice text-copper" />
                <div className="arch-text">
                    <p className="arch-details text-sm font-normal tracking-[0.32em] text-accent uppercase">
                        {subtitle}
                    </p>
                    <h2 className="arch-title font-display text-copper">{heading}</h2>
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
