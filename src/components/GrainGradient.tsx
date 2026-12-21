import { ScriptOnce } from '@tanstack/react-router'
import grain from '../assets/grain.svg'
import type { GlowField } from '../data/glows.ts'
import { startGradientAnimation } from '../lib/gradientAnimation.ts'
import { gradientShader } from '../lib/gradientShader.ts'
import { stillGradient } from '../lib/stillGradient.ts'

const startBeforeFirstPaint = (field: GlowField) =>
    `(${startGradientAnimation})(document.currentScript.previousElementSibling,${JSON.stringify(gradientShader(field))})`

export default function GrainGradient({ field }: { field: GlowField }) {
    return (
        <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 overflow-hidden"
            style={{ background: stillGradient(field) }}
        >
            <canvas suppressHydrationWarning className="absolute inset-0 size-full" />
            <ScriptOnce>{startBeforeFirstPaint(field)}</ScriptOnce>
            <div
                className={`absolute inset-0 ${field.grain}`}
                style={{ backgroundImage: `url("${grain}")` }}
            />
        </div>
    )
}
