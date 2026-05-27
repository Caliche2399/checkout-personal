import { useIntl } from 'react-intl'
import { useCart } from '../context/CartContext'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

export default function Header({ onCartOpen }) {
  const { itemCount } = useCart()
  const { isDark, toggle } = useTheme()
  const { locale, setLocale } = useLanguage()
  const intl = useIntl()

  const navLinks = [
    { id: 'products', label: intl.formatMessage({ id: 'nav.products' }), href: '#productos' },
    { id: 'features', label: intl.formatMessage({ id: 'nav.features' }), href: '#caracteristicas' },
    { id: 'faq', label: intl.formatMessage({ id: 'nav.faq' }), href: '#faq' },
  ]

  return (
    <header
      className="sticky top-0 z-40"
      style={{
        background: 'var(--bg-header)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">

        {/* Logo */}
        <a href="/" className="shrink-0 select-none" style={{ textDecoration: 'none' }}>
          <span
            className="font-bold text-xl tracking-tight"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-1)' }}
          >
            PAY<span style={{ color: 'var(--brand-a)' }}>KIT</span>
          </span>
        </a>

        {/* Nav links — hidden on mobile */}
        <nav className="hidden md:flex items-center gap-6" aria-label={intl.formatMessage({ id: 'nav.products' })}>
          {navLinks.map(({ id, label, href }) => (
            <a
              key={id}
              href={href}
              className="text-sm transition-colors duration-150"
              style={{ color: 'var(--text-2)', fontFamily: 'var(--font-body)', textDecoration: 'none' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--text-1)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-2)'}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Language toggle */}
          <button
            onClick={() => setLocale(locale === 'es' ? 'en' : 'es')}
            aria-label={intl.formatMessage({ id: 'header.lang.switch' })}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold transition-colors duration-150"
            style={{
              fontFamily: 'var(--font-mono)',
              background: 'transparent',
              border: '1px solid var(--border-strong)',
              color: 'var(--text-3)',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-brand)'; e.currentTarget.style.borderColor = 'var(--border-brand)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-3)'; e.currentTarget.style.borderColor = 'var(--border-strong)' }}
          >
            {intl.formatMessage({ id: 'header.lang.switch' })}
          </button>

          {/* Theme toggle */}
          <button
            onClick={toggle}
            aria-label={isDark
              ? intl.formatMessage({ id: 'header.theme.to-light' })
              : intl.formatMessage({ id: 'header.theme.to-dark' })
            }
            className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors duration-150"
            style={{
              background: 'transparent',
              border: '1px solid var(--border-strong)',
              color: 'var(--text-3)',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--text-1)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-3)'}
          >
            {isDark ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {/* Cart button */}
          <button
            onClick={onCartOpen}
            aria-label={intl.formatMessage({ id: 'header.cart.arialabel' }, { count: itemCount })}
            className="relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150"
            style={{
              fontFamily: 'var(--font-body)',
              background: itemCount > 0 ? 'var(--brand-a)' : 'transparent',
              border: itemCount > 0 ? '1px solid var(--brand-a)' : '1px solid var(--border-strong)',
              color: itemCount > 0 ? '#fff' : 'var(--text-2)',
            }}
            onMouseEnter={e => {
              if (itemCount === 0) {
                e.currentTarget.style.color = 'var(--text-1)'
                e.currentTarget.style.borderColor = 'var(--border-brand)'
              }
            }}
            onMouseLeave={e => {
              if (itemCount === 0) {
                e.currentTarget.style.color = 'var(--text-2)'
                e.currentTarget.style.borderColor = 'var(--border-strong)'
              }
            }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span className="hidden sm:inline">
              {intl.formatMessage({ id: 'header.cart' })}
            </span>
            {itemCount > 0 && (
              <span
                className="text-xs font-bold tabular-nums"
                aria-hidden="true"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {itemCount > 9 ? '9+' : itemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
