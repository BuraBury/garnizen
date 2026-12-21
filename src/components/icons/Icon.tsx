import type { SVGProps } from 'react'

export default function Icon({ className = 'size-6', ...props }: SVGProps<SVGSVGElement>) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            className={className}
            {...props}
        />
    )
}
