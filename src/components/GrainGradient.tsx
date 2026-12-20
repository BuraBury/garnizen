import { ScriptOnce } from '@tanstack/react-router'
import grain from '../assets/grain.svg'
import { startGradientAnimation } from '../lib/gradientAnimation.ts'
import { gradientShader } from '../lib/gradientShader.ts'
import { stillGradient } from '../lib/stillGradient.ts'

const startBeforeFirstPaint = `(${startGradientAnimation})(document.currentScript.previousElementSibling,${JSON.stringify(gradientShader)})`

export default function GrainGradient() {
    return (
        <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 overflow-hidden"
            style={{ background: stillGradient }}
        >
            <canvas suppressHydrationWarning className="absolute inset-0 size-full" />
            <ScriptOnce>{startBeforeFirstPaint}</ScriptOnce>
            <div
                className="absolute inset-0 opacity-55 mix-blend-overlay"
                style={{ backgroundImage: `url("${grain}")` }}
            />
        </div>
    )
}
