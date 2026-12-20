import { useTranslation } from 'react-i18next'
import signet from '../assets/signet.png'
import wordmark from '../assets/wordmark.png'

export default function Logo() {
    const { t } = useTranslation()

    return (
        <h1
            id="logo"
            className="flex w-[min(100%,62svh,clamp(18.75rem,10rem+35vw,30rem))] flex-col items-center gap-7"
        >
            <img src={signet} alt="" width={248} height={256} className="h-auto w-4/15" />
            <img
                src={wordmark}
                alt={t('brand.full')}
                width={1640}
                height={387}
                className="h-auto w-full"
            />
        </h1>
    )
}
