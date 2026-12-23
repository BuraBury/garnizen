import { useEffect } from 'react'
import { skipArchOnTheWayTo } from '../lib/archEntrance.ts'

const smooth = 'motion-safe:scroll-smooth'
const scrollStarted = 100

let stopGliding: ReturnType<typeof setTimeout> | undefined

function glide({ target }: MouseEvent) {
    const link = (target as Element).closest<HTMLAnchorElement>('a[href*="#"]')
    if (!link) return

    if (!link.matches('[data-plays-arch]')) skipArchOnTheWayTo(link.hash)

    const page = document.documentElement
    page.classList.add(smooth)
    // A scroll that has started stays smooth, and the Back button still jumps.
    clearTimeout(stopGliding)
    stopGliding = setTimeout(() => page.classList.remove(smooth), scrollStarted)
}

export function useGlideToSections() {
    useEffect(() => {
        addEventListener('click', glide, { capture: true })
        return () => removeEventListener('click', glide, { capture: true })
    }, [])
}
