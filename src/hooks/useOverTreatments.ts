import { useEffect, useState } from 'react'

const topOfScreen = '-1px 0px -90%'

export function useOverTreatments() {
    const [over, setOver] = useState(false)

    useEffect(() => {
        const treatments = document.getElementById('zabiegi')
        if (!treatments) return

        const observer = new IntersectionObserver(([entry]) => setOver(entry.isIntersecting), {
            rootMargin: topOfScreen,
        })
        observer.observe(treatments)

        return () => observer.disconnect()
    }, [])

    return over
}
