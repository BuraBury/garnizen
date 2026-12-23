import { useEffect, useState } from 'react'

export function useActiveSection(hrefs: string[]) {
    const [active, setActive] = useState<string>()

    useEffect(() => {
        const sections = hrefs.flatMap((href) => {
            const { pathname, hash } = new URL(href, location.href)
            if (pathname !== location.pathname) return []
            const target = hash ? document.getElementById(hash.slice(1)) : document.body
            const element = target?.matches('[data-centered-target]')
                ? target.parentElement
                : target
            return element ? [{ href, element }] : []
        })
        const update = () => {
            const reached = sections.findLast(
                ({ element }) => element.getBoundingClientRect().top <= innerHeight / 2,
            )
            setActive(reached?.href)
        }

        update()
        addEventListener('scroll', update, { passive: true })
        addEventListener('resize', update)

        return () => {
            removeEventListener('scroll', update)
            removeEventListener('resize', update)
        }
    }, [hrefs])

    return active
}
