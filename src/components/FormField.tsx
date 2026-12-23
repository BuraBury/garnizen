import { useId, type ComponentProps } from 'react'

type FieldProps = { label: string; error?: string }
type InputProps = FieldProps & { hint?: string } & ComponentProps<'input'>
type TextAreaProps = FieldProps & ComponentProps<'textarea'>

const control =
    'w-full rounded-none font-display text-2xl/10 font-normal outline-offset-2 focus-visible:outline-2'

function useFieldIds(error?: string) {
    const id = useId()
    const errorId = `${id}-error`
    const controlProps = {
        id,
        'aria-invalid': Boolean(error),
        'aria-describedby': error && errorId,
    }

    return { id, errorId, controlProps }
}

function ErrorMessage({ id, children }: { id: string; children?: string }) {
    if (!children) return null

    return (
        <p id={id} className="text-sm font-normal text-error">
            {children}
        </p>
    )
}

export function InputField({ label, hint, error, ...props }: InputProps) {
    const { id, errorId, controlProps } = useFieldIds(error)

    return (
        <div className="grid gap-1">
            <label htmlFor={id} className="text-sm font-medium">
                {label}
                {hint && <span className="font-normal"> {hint}</span>}
            </label>
            <ErrorMessage id={errorId}>{error}</ErrorMessage>
            <input
                className={`h-11 border-b-[1.5px] border-surface/60 aria-invalid:border-error ${control}`}
                {...controlProps}
                {...props}
            />
        </div>
    )
}

export function RuledTextArea({ label, error, ...props }: TextAreaProps) {
    const { id, errorId, controlProps } = useFieldIds(error)

    return (
        <div className="flex grow flex-col gap-1">
            <label htmlFor={id} className="text-sm font-medium">
                {label}
            </label>
            <ErrorMessage id={errorId}>{error}</ErrorMessage>
            <textarea
                className={`ruled-lines min-h-70 grow resize-none ${control}`}
                {...controlProps}
                {...props}
            />
        </div>
    )
}
