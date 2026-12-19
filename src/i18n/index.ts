import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import pl from './locales/pl.json'

export const resources = { pl: { translation: pl } } as const

i18n.use(initReactI18next).init({
    resources,
    lng: 'pl',
    initAsync: false,
    interpolation: { escapeValue: false },
})

export default i18n
