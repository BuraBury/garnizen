import { useEffect, useState } from 'react'

const headerArea = '-1px 0px -90%'
export const topEdge = '0px 0px -99.9%'

export function useUnderHeader(selector: string, area = headerArea) {
    const [isUnder, setIsUnder] = useState(false)

    useEffect(() => {
        const underHeader = new Set<Element>()
        const observer = new IntersectionObserver(
            (entries) => {
                for (const { target, isIntersecting } of entries) {
                    if (isIntersecting) underHeader.add(target)
                    else underHeader.delete(target)
                }
                setIsUnder(underHeader.size > 0)
            },
            { rootMargin: area },
        )
        for (const element of document.querySelectorAll(selector)) observer.observe(element)

        return () => observer.disconnect()
    }, [selector, area])

    return isUnder
}
