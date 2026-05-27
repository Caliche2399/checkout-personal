import { useIntl } from 'react-intl'
import { useCart } from '../context/CartContext'

const PRODUCT_EMOJIS = {
  'aura-pods':  '🎧',
  'nova-watch': '⌚',
  'flux-keys':  '⌨️',
  'volt-hub':   '🔌',
}

const INDEX_LABELS = ['01', '02', '03', '04']

export default function ProductCard({ product, index = 0 }) {
  const { items, addItem, updateQty } = useCart()
  const intl = useIntl()
  const cartItem = items.find(i => i.id === product.id)
  const qty = cartItem?.qty ?? 0

  const fmt = (n) => intl.formatNumber(n, { style: 'currency', currency: 'USD' })

  const name = intl.formatMessage({ id: `product.${product.id}.name` })
  const tagline = intl.formatMessage({ id: `product.${product.id}.tagline` })
  const category = intl.formatMessage({ id: `product.${product.id}.category` })
  const features = product.features.map((_, i) =>
    intl.formatMessage({ id: `product.${product.id}.feature.${i}` })
  )

  return (
    <article
      className="group relative flex flex-col rounded-xl overflow-hidden transition-all duration-200"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-card)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'var(--border-brand)'
        e.currentTarget.style.boxShadow = 'var(--shadow-brand)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.boxShadow = 'var(--shadow-card)'
      }}
    >
      {/* Product visual area */}
      <div
        className="relative flex items-end justify-between px-5 pt-5 pb-4"
        style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-surface)' }}
      >
        {/* Large index number */}
        <span
          className="text-6xl font-bold select-none leading-none"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--border-strong)' }}
          aria-hidden="true"
        >
          {INDEX_LABELS[index] ?? '01'}
        </span>

        {/* Emoji icon + optional badge */}
        <div className="flex flex-col items-end gap-2">
          {product.badge && (
            <span
              className="text-xs font-semibold px-2 py-0.5 rounded"
              style={{
                fontFamily: 'var(--font-display)',
                border: '1px solid var(--border-brand)',
                color: 'var(--text-brand)',
                background: 'var(--bg-tag)',
              }}
            >
              {intl.formatMessage({ id: `product.${product.id}.badge` })}
            </span>
          )}
          <span className="text-4xl" aria-hidden="true">{PRODUCT_EMOJIS[product.id] ?? '📦'}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <span
          className="text-xs font-semibold uppercase tracking-widest mb-2"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-3)' }}
        >
          {category}
        </span>

        <h2
          className="font-semibold text-lg mb-1 leading-tight"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--text-1)' }}
        >
          {name}
        </h2>

        <p className="text-sm mb-4" style={{ color: 'var(--text-2)' }}>{tagline}</p>

        <ul className="flex flex-col gap-1.5 mb-5 flex-1">
          {features.map(f => (
            <li key={f} className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-2)' }}>
              <span style={{ color: 'var(--brand-a)', fontSize: '10px', flexShrink: 0 }}>▪</span>
              {f}
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between gap-3 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
          <span
            className="font-medium text-xl tabular-nums"
            style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-1)' }}
          >
            {fmt(product.price)}
          </span>

          {qty === 0 ? (
            <button
              onClick={() => addItem(product)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150 active:scale-95"
              style={{
                fontFamily: 'var(--font-display)',
                background: 'transparent',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-2)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--brand-a)'
                e.currentTarget.style.borderColor = 'var(--brand-a)'
                e.currentTarget.style.color = '#fff'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.borderColor = 'var(--border-strong)'
                e.currentTarget.style.color = 'var(--text-2)'
              }}
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              {intl.formatMessage({ id: 'products.add' })}
            </button>
          ) : (
            <div
              className="flex items-center gap-0 rounded-lg overflow-hidden"
              style={{ border: '1px solid var(--border-brand)' }}
              role="group"
              aria-label={intl.formatMessage({ id: 'products.qty.group' }, { name })}
            >
              <button
                onClick={() => updateQty(product.id, qty - 1)}
                aria-label={intl.formatMessage({ id: 'products.qty.decrease' })}
                className="w-9 h-9 flex items-center justify-center transition-colors"
                style={{ color: 'var(--text-3)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--text-brand)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-3)'}
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
                </svg>
              </button>
              <span
                className="w-8 text-center text-sm font-medium tabular-nums"
                style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-1)' }}
              >
                {qty}
              </span>
              <button
                onClick={() => updateQty(product.id, qty + 1)}
                aria-label={intl.formatMessage({ id: 'products.qty.increase' })}
                className="w-9 h-9 flex items-center justify-center transition-colors"
                style={{ color: 'var(--text-3)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--text-brand)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-3)'}
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
