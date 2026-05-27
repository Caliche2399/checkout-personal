import { useIntl, FormattedMessage } from 'react-intl'

export default function HeroSection() {
  const intl = useIntl()

  return (
    <section className="relative overflow-hidden" style={{ borderBottom: '1px solid var(--border)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">

          {/* Left: editorial headline */}
          <div className="lg:col-span-3 flex flex-col gap-6" style={{ animation: 'fade-up 0.6s ease both' }}>
            <span
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: 'var(--text-brand)', fontFamily: 'var(--font-mono)' }}
            >
              <FormattedMessage id="hero.label" />
            </span>

            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.0] tracking-tight"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-1)' }}
            >
              <FormattedMessage
                id="hero.headline"
                values={{
                  br: <br />,
                  accent: (chunks) => (
                    <span className="relative inline-block" style={{ color: 'var(--brand-a)' }}>
                      {chunks}
                    </span>
                  ),
                }}
              />
            </h1>

            <p className="text-lg leading-relaxed max-w-lg" style={{ color: 'var(--text-2)', fontFamily: 'var(--font-body)' }}>
              <FormattedMessage id="hero.body" />
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a
                href="#productos"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white transition-all duration-150 active:scale-95"
                style={{
                  background: 'var(--brand-a)',
                  fontFamily: 'var(--font-display)',
                  boxShadow: 'var(--shadow-brand)',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#B03D25'}
                onMouseLeave={e => e.currentTarget.style.background = 'var(--brand-a)'}
              >
                <FormattedMessage id="hero.cta" />
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>

              {/* Test card footnote */}
              <p className="text-xs" style={{ color: 'var(--text-3)', fontFamily: 'var(--font-body)' }}>
                <FormattedMessage
                  id="hero.testcard"
                  values={{
                    number: (
                      <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-2)' }}>
                        4242 4242 4242 4242
                      </span>
                    ),
                  }}
                />
              </p>
            </div>
          </div>

          {/* Right: product showcase card */}
          <div
            className="lg:col-span-2 hidden lg:flex"
            style={{ animation: 'fade-up 0.6s 0.15s ease both' }}
          >
            <HeroProductCard intl={intl} />
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroProductCard({ intl }) {
  const features = [0, 1, 2].map(i =>
    intl.formatMessage({ id: `product.aura-pods.feature.${i}` })
  )

  return (
    <div
      className="w-full rounded-2xl overflow-hidden"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-strong)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      {/* Product visual area */}
      <div
        className="flex items-center justify-center py-12 px-8"
        style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)' }}
      >
        <div
          className="w-24 h-24 rounded-2xl flex items-center justify-center text-5xl"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
          aria-hidden="true"
        >
          🎧
        </div>
      </div>

      {/* Product info */}
      <div className="p-6 flex flex-col gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>
            {intl.formatMessage({ id: 'product.aura-pods.category' })}
          </span>
          <h3
            className="text-xl font-semibold mt-1"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-1)' }}
          >
            {intl.formatMessage({ id: 'product.aura-pods.name' })}
          </h3>
          <p className="text-sm mt-1" style={{ color: 'var(--text-2)' }}>
            {intl.formatMessage({ id: 'product.aura-pods.tagline' })}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <span
            className="text-2xl font-medium"
            style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-1)' }}
          >
            $79.99
          </span>
          <span
            className="text-xs px-2.5 py-1 rounded font-semibold"
            style={{
              fontFamily: 'var(--font-display)',
              border: '1px solid var(--border-brand)',
              color: 'var(--text-brand)',
              background: 'var(--bg-tag)',
            }}
          >
            {intl.formatMessage({ id: 'product.aura-pods.badge' })}
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          {features.map(f => (
            <div key={f} className="flex items-center gap-2">
              <span style={{ color: 'var(--brand-a)', fontSize: '10px' }}>▪</span>
              <span className="text-xs" style={{ color: 'var(--text-2)' }}>{f}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
