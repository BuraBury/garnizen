// A link to this id centres the parent under the header, or starts at its top when it is too tall to fit.
export default function CenteredTarget({ id }: { id: string }) {
    return (
        <span
            id={id}
            data-centered-target
            className="pointer-events-none absolute top-1/2 left-0 h-[max(100%,100svh_-_var(--spacing-header))] -translate-y-1/2"
        />
    )
}
