import studioRoom from '../assets/studio-room.jpg'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import Cornice from './Cornice.tsx'

export default function TreatmentsIntro({ className }: { className: string }) {
    const { heading, subtitle, lead } = texts.treatments

    return (
        <div className={`treatments-intro ${className}`}>
            <div className="treatments-intro-stage">
                <div className="treatments-intro-panel">
                    <Cornice className="treatments-intro-cornice text-copper" />
                    <p className="text-sm font-normal tracking-[0.32em] uppercase">{subtitle}</p>
                    <h2 className="treatments-intro-title font-display">{heading}</h2>
                    <p className="treatments-intro-lead max-w-105 font-display text-pretty">
                        {keepShortWords(lead)}
                    </p>
                </div>
                <div className="relative">
                    <img
                        src={studioRoom}
                        alt={texts.about.photoAlt}
                        width={1581}
                        height={995}
                        loading="lazy"
                        className="absolute inset-0 size-full object-cover object-[56%_50%]"
                    />
                    <div
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-[56%] bg-linear-to-r from-[rgb(23_22_21/62%)] to-transparent"
                    />
                </div>
            </div>
        </div>
    )
}
