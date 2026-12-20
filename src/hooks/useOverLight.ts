import { useEffect, useState } from 'react'

const topOfScreen = '-1px 0px -90%'

export function useOverLight() {
    const [over, setOver] = useState(false)

    useEffect(() => {
        const underHeader = new Set<Element>()
        const observer = new IntersectionObserver(
            (entries) => {
                for (const { target, isIntersecting } of entries) {
                    if (isIntersecting) underHeader.add(target)
                    else underHeader.delete(target)
                }
                setOver(underHeader.size > 0)
            },
            { rootMargin: topOfScreen },
        )
        for (const light of document.querySelectorAll('[data-light]')) observer.observe(light)

        return () => observer.disconnect()
    }, [])

    return over
}
