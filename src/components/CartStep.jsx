import { useIntl, FormattedMessage } from 'react-intl'
import { useCart } from '../context/CartContext'

const PRODUCT_EMOJIS = {
  'aura-pods':  '🎧',
  'nova-watch': '⌚',
  'flux-keys':  '⌨️',
  'volt-hub':   '🔌',
}

export default function CartStep({ onContinue, onClose }) {
  const { items, removeItem, updateQty, subtotal, tax, total } = useCart()
  const intl = useIntl()

  const fmt = (n) => intl.formatNumber(n, { style: 'currency', currency: 'USD' })

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-5 text-center">
        <div
          className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl"
          style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}
          aria-hidden="true"
        >
          🛒
        </div>
        <div>
          <p
            className="font-semibold mb-1"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-1)' }}
          >
            <FormattedMessage id="cart.empty.title" />
          </p>
          <p className="text-sm" style={{ color: 'var(--text-3)' }}>
            <FormattedMessage id="cart.empty.body" />
          </p>
        </div>
        <button
          onClick={onClose}
          className="px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-150 active:scale-95"
          style={{
            fontFamily: 'var(--font-display)',
            background: 'transparent',
            border: '1px solid var(--border-brand)',
            color: 'var(--text-brand)',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'var(--brand-a)'
            e.currentTarget.style.color = '#fff'
            e.currentTarget.style.borderColor = 'var(--brand-a)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.color = 'var(--text-brand)'
            e.currentTarget.style.borderColor = 'var(--border-brand)'
          }}
        >
          <FormattedMessage id="cart.empty.cta" />
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Item list */}
      <ul className="flex flex-col gap-2">
        {items.map(item => {
          const itemName = intl.formatMessage({ id: `product.${item.id}.name` })
          return (
            <li
              key={item.id}
              className="flex items-center gap-3 py-3"
              style={{ borderBottom: '1px solid var(--border)' }}
            >
              <div
                className="w-10 h-10 rounded-lg shrink-0 flex items-center justify-center text-xl"
                style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}
                aria-hidden="true"
              >
                {PRODUCT_EMOJIS[item.id] ?? '📦'}
              </div>

              <div className="flex-1 min-w-0">
                <p
                  className="text-sm font-medium truncate"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--text-1)' }}
                >
                  {itemName}
                </p>
                <p
                  className="text-xs tabular-nums"
                  style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-3)' }}
                >
                  {intl.formatMessage({ id: 'cart.item.perunit' }, { price: fmt(item.price) })}
                </p>
              </div>

              {/* Qty controls */}
              <div
                className="flex items-center rounded-lg"
                style={{ border: '1px solid var(--border)' }}
                role="group"
                aria-label={intl.formatMessage({ id: 'products.qty.group' }, { name: itemName })}
              >
                <button
                  onClick={() => updateQty(item.id, item.qty - 1)}
                  className="w-7 h-7 flex items-center justify-center transition-colors"
                  style={{ color: 'var(--text-3)' }}
                  aria-label={intl.formatMessage({ id: 'products.qty.decrease' })}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--text-brand)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-3)'}
                >
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
                  </svg>
                </button>
                <span
                  className="w-6 text-center text-xs font-medium tabular-nums"
                  style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-1)' }}
                >
                  {item.qty}
                </span>
                <button
                  onClick={() => updateQty(item.id, item.qty + 1)}
                  className="w-7 h-7 flex items-center justify-center transition-colors"
                  style={{ color: 'var(--text-3)' }}
                  aria-label={intl.formatMessage({ id: 'products.qty.increase' })}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--text-brand)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-3)'}
                >
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>

              {/* Subtotal */}
              <span
                className="text-sm font-medium w-16 text-right tabular-nums shrink-0"
                style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-1)' }}
              >
                {fmt(item.price * item.qty)}
              </span>

              {/* Remove */}
              <button
                onClick={() => removeItem(item.id)}
                className="transition-colors ml-1 shrink-0"
                style={{ color: 'var(--text-3)' }}
                aria-label={intl.formatMessage({ id: 'products.qty.remove' }, { name: itemName })}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--text-danger)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-3)'}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </li>
          )
        })}
      </ul>

      {/* Price breakdown */}
      <div className="flex flex-col gap-2 py-3">
        {[
          { id: 'cart.subtotal', value: fmt(subtotal) },
          { id: 'cart.tax', value: fmt(tax) },
        ].map(({ id, value }) => (
          <div key={id} className="flex justify-between text-sm">
            <span style={{ color: 'var(--text-3)' }}>
              <FormattedMessage id={id} />
            </span>
            <span
              className="tabular-nums"
              style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-2)' }}
            >
              {value}
            </span>
          </div>
        ))}
        <div className="flex justify-between text-sm">
          <span style={{ color: 'var(--text-3)' }}>
            <FormattedMessage id="cart.shipping" />
          </span>
          <span className="font-semibold" style={{ color: 'var(--text-success)' }}>
            <FormattedMessage id="cart.shipping.free" />
          </span>
        </div>
        <div
          className="flex justify-between pt-3 mt-1"
          style={{ borderTop: '1px solid var(--border-strong)' }}
        >
          <span
            className="font-semibold"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-1)' }}
          >
            <FormattedMessage id="cart.total" />
          </span>
          <span
            className="font-bold text-lg tabular-nums"
            style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-1)' }}
          >
            {fmt(total)}
          </span>
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={onContinue}
        className="w-full py-3.5 rounded-lg text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-150 active:scale-[0.98]"
        style={{
          background: 'var(--brand-a)',
          fontFamily: 'var(--font-display)',
          boxShadow: 'var(--shadow-brand)',
        }}
        onMouseEnter={e => e.currentTarget.style.background = '#B03D25'}
        onMouseLeave={e => e.currentTarget.style.background = 'var(--brand-a)'}
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
        </svg>
        <FormattedMessage id="cart.cta" />
        {' — '}
        <span style={{ fontFamily: 'var(--font-mono)' }}>{fmt(total)}</span>
      </button>
    </div>
  )
}
