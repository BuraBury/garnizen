const aboveBottomEdge = '0px 0px -10%'

export function revealOnView(element: HTMLElement | null) {
    if (!element) return

    const observer = new IntersectionObserver(
        ([entry]) => {
            if (!entry.isIntersecting) return
            element.dataset.revealed = ''
            observer.disconnect()
        },
        { rootMargin: aboveBottomEdge },
    )
    observer.observe(element)

    return () => observer.disconnect()
}
