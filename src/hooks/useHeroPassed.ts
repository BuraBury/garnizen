import { useEffect, useState } from 'react'

const belowTopQuarter = '-25% 0px 0px'

export function useHeroPassed(startsWithHero: boolean) {
    const [passed, setPassed] = useState(!startsWithHero)

    useEffect(() => {
        const hero = document.getElementById('hero')
        if (!hero) return

        const observer = new IntersectionObserver(
            (entries) => setPassed(!entries.at(-1)!.isIntersecting),
            { rootMargin: belowTopQuarter },
        )
        observer.observe(hero)

        return () => observer.disconnect()
    }, [])

    return passed
}
