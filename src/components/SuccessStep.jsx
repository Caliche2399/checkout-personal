import { useIntl, FormattedMessage } from 'react-intl'

export default function SuccessStep({ orderData, onClose }) {
  const { name, email, orderId, total, paymentMethod } = orderData
  const isPayPal = paymentMethod === 'paypal'
  const intl = useIntl()

  const fmt = (n) => intl.formatNumber(n, { style: 'currency', currency: 'USD' })

  const rows = [
    {
      label: intl.formatMessage({ id: 'success.order.label' }),
      value: (
        <span
          className="font-medium tracking-wider"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-1)' }}
        >
          {orderId}
        </span>
      ),
    },
    {
      label: intl.formatMessage({ id: 'success.customer.label' }),
      value: <span className="font-medium" style={{ color: 'var(--text-1)' }}>{name}</span>,
    },
    ...(total ? [{
      label: intl.formatMessage({ id: 'success.total.label' }),
      value: (
        <span
          className="font-bold"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-brand)' }}
        >
          {fmt(total)}
        </span>
      ),
    }] : []),
    {
      label: intl.formatMessage({ id: 'success.method.label' }),
      value: isPayPal ? (
        <span className="font-medium text-sm">
          <span style={{ color: '#3b82f6' }}>Pay</span>
          <span style={{ color: '#60a5fa' }}>Pal</span>
        </span>
      ) : (
        <span className="font-medium text-xs" style={{ color: 'var(--text-2)' }}>
          <FormattedMessage id="success.method.card" />
        </span>
      ),
    },
    {
      label: intl.formatMessage({ id: 'success.status.label' }),
      value: (
        <span
          className="flex items-center gap-1.5 font-medium"
          style={{ color: 'var(--text-success)' }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: 'var(--text-success)' }}
            aria-hidden="true"
          />
          <FormattedMessage id="success.status.value" />
        </span>
      ),
    },
  ]

  return (
    <div className="flex flex-col items-center text-center gap-6 py-4">
      {/* Check icon */}
      <div className="relative">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{ background: 'var(--bg-tag)', border: '2px solid var(--brand-a)' }}
        >
          <svg
            className="w-9 h-9"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
            style={{ color: 'var(--brand-a)' }}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div
          className="absolute inset-0 rounded-full opacity-20"
          style={{ background: 'var(--brand-a)', animation: 'pulse-ring 1.5s ease-out forwards' }}
          aria-hidden="true"
        />
      </div>

      <div>
        <h2
          className="text-2xl font-bold mb-2"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--text-1)' }}
        >
          <FormattedMessage id="success.headline" />
        </h2>
        <p className="text-sm max-w-xs leading-relaxed" style={{ color: 'var(--text-2)' }}>
          <FormattedMessage id="success.body" />
          {email && (
            <>{' '}<FormattedMessage
              id="success.email.sent"
              values={{
                email: <span className="font-semibold" style={{ color: 'var(--text-1)' }}>{email}</span>,
              }}
            /></>
          )}
        </p>
      </div>

      {/* Order details */}
      <div
        className="w-full rounded-xl p-5 flex flex-col gap-3 text-sm"
        style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}
      >
        {rows.map(({ label, value }) => (
          <div
            key={label}
            className="flex justify-between items-center py-2"
            style={{ borderBottom: '1px solid var(--border)' }}
          >
            <span style={{ color: 'var(--text-3)' }}>{label}</span>
            {value}
          </div>
        ))}
      </div>

      <p className="text-xs max-w-xs" style={{ color: 'var(--text-3)' }}>
        <FormattedMessage id={isPayPal ? 'success.sandbox.paypal' : 'success.sandbox.card'} />
      </p>

      <button
        onClick={onClose}
        className="w-full py-3.5 rounded-lg font-semibold text-sm transition-all duration-150 active:scale-[0.98]"
        style={{
          fontFamily: 'var(--font-display)',
          background: 'transparent',
          border: '1px solid var(--border-strong)',
          color: 'var(--text-2)',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'var(--border-brand)'
          e.currentTarget.style.color = 'var(--text-brand)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'var(--border-strong)'
          e.currentTarget.style.color = 'var(--text-2)'
        }}
      >
        <FormattedMessage id="success.back" />
      </button>
    </div>
  )
}
