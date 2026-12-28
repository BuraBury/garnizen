export const accordionId = (id: string) => `${id}-mobile`

// Below md the linked section is hidden, so the browser can't scroll to it.
export function openLinkedAccordion() {
    const linked = document.getElementById(accordionId(location.hash.slice(1)))
    if (!(linked instanceof HTMLDetailsElement)) return

    linked.open = true
    linked.scrollIntoView()
}
