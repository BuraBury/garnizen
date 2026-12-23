import { useEffect } from 'react'

const smooth = 'motion-safe:scroll-smooth'
const scrollStarted = 100

let stopGliding: ReturnType<typeof setTimeout> | undefined

function glide({ target }: MouseEvent) {
    if (!(target as Element).closest('a[href*="#"]')) return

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
