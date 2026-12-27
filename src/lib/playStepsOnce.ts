export function playStepsOnce(stage: HTMLElement | null) {
    if (!stage) return

    const keepPlayed = ({ target }: AnimationEvent) => {
        ;(target as HTMLElement).dataset.played = ''
    }
    const markPassed = () => {
        if (stage.getBoundingClientRect().bottom < 0) stage.dataset.passed = ''
    }

    markPassed()
    stage.addEventListener('animationend', keepPlayed)
    // Shortening the page during a glide to a section would make it overshoot.
    addEventListener('scrollend', markPassed)

    return () => {
        stage.removeEventListener('animationend', keepPlayed)
        removeEventListener('scrollend', markPassed)
    }
}
