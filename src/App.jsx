import { useState } from 'react'
import { useIntl, FormattedMessage } from 'react-intl'
import { CartProvider } from './context/CartContext'
import { ThemeProvider } from './context/ThemeContext'
import { LanguageProvider } from './context/LanguageContext'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import StatsMarquee from './components/StatsMarquee'
import ProductGrid from './components/ProductGrid'
import TestimonialsSection from './components/TestimonialsSection'
import PaymentBanner from './components/PaymentBanner'
import CheckoutModal from './components/CheckoutModal'

function AppShell() {
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const intl = useIntl()

  const footerLinks = [
    { id: 'products', label: intl.formatMessage({ id: 'footer.project.products' }), href: '#productos' },
    { id: 'features', label: intl.formatMessage({ id: 'footer.project.features' }), href: '#caracteristicas' },
    { id: 'checkout', label: intl.formatMessage({ id: 'footer.project.checkout' }), href: '#' },
  ]

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-page)' }}>
      <Header onCartOpen={() => setCheckoutOpen(true)} />
      <main className="flex-1">
        <HeroSection />
        <StatsMarquee />
        <ProductGrid />
        <TestimonialsSection />
        <PaymentBanner />
      </main>

      <footer style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-surface)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {/* Brand */}
            <div className="flex flex-col gap-3">
              <span
                className="font-bold text-xl tracking-tight"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--text-1)' }}
              >
                PAY<span style={{ color: 'var(--brand-a)' }}>KIT</span>
              </span>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-3)' }}>
                <FormattedMessage id="footer.brand.desc" />
              </p>
              <a
                href="mailto:carlos.aguilar@secureip.io"
                className="text-xs transition-colors hover:underline"
                style={{ color: 'var(--text-brand)' }}
              >
                carlos.aguilar@secureip.io
              </a>
            </div>

            {/* Links */}
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--text-3)' }}>
                <FormattedMessage id="footer.project.label" />
              </span>
              <nav className="flex flex-col gap-2">
                {footerLinks.map(({ id, label, href }) => (
                  <a
                    key={id}
                    href={href}
                    className="text-sm transition-colors hover:underline"
                    style={{ color: 'var(--text-2)' }}
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Tech */}
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--text-3)' }}>
                <FormattedMessage id="footer.tech.label" />
              </span>
              <div className="flex flex-col gap-2">
                {['React 19 + Vite', 'Stripe Sandbox', 'PayPal Sandbox', 'Netlify Functions'].map(t => (
                  <span key={t} className="text-sm" style={{ color: 'var(--text-2)' }}>{t}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2" style={{ borderTop: '1px solid var(--border)' }}>
            <span className="text-xs" style={{ color: 'var(--text-3)' }}>
              <FormattedMessage id="footer.copyright" />
            </span>
            <span
              className="text-xs px-2 py-1 rounded"
              style={{
                fontFamily: 'var(--font-mono)',
                background: 'var(--bg-tag)',
                color: 'var(--text-brand)',
                border: '1px solid var(--border-brand)',
              }}
            >
              SANDBOX MODE
            </span>
          </div>
        </div>
      </footer>

      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <CartProvider>
          <AppShell />
        </CartProvider>
      </ThemeProvider>
    </LanguageProvider>
  )
}
