import { createContext, useContext, useState } from 'react'
import { IntlProvider } from 'react-intl'
import esMessages from '../i18n/es'
import enMessages from '../i18n/en'

const messages = { es: esMessages, en: enMessages }

const LanguageContext = createContext({ locale: 'es', setLocale: () => {} })

export function LanguageProvider({ children }) {
  const [locale, setLocale] = useState(
    () => localStorage.getItem('paykit-locale') ?? 'es'
  )

  function changeLocale(next) {
    localStorage.setItem('paykit-locale', next)
    setLocale(next)
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale: changeLocale }}>
      <IntlProvider messages={messages[locale]} locale={locale} defaultLocale="es">
        {children}
      </IntlProvider>
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
