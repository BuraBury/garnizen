import { useEffect, useState, type RefObject } from 'react'

const visiblePart = 0.9

export function useLogoPassed(header: RefObject<HTMLElement | null>) {
    const [passed, setPassed] = useState(false)

    useEffect(() => {
        const logo = document.getElementById('logo')
        if (!logo) return

        const observer = new IntersectionObserver(
            ([entry]) => setPassed(entry.intersectionRatio < visiblePart),
            {
                threshold: visiblePart,
                rootMargin: `-${header.current!.offsetHeight}px 0px 100%`,
            },
        )
        observer.observe(logo)

        return () => observer.disconnect()
    }, [header])

    return passed
}
