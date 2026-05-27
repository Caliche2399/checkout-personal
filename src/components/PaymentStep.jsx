import { useState, useEffect } from 'react'
import { useIntl, FormattedMessage } from 'react-intl'
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import { useCart } from '../context/CartContext'
import { useTheme } from '../context/ThemeContext'
import PayPalSection from './PayPalSection'

const STRIPE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
const stripePromise = STRIPE_KEY ? loadStripe(STRIPE_KEY) : null

async function sendConfirmationEmail({ name, email, orderId, total, items, paymentMethod }) {
  if (!email || !email.includes('@')) return
  try {
    await fetch('/.netlify/functions/send-confirmation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, orderId, total, items, paymentMethod }),
    })
  } catch {
    // Non-critical — silently ignore
  }
}

export default function PaymentStep({ onSuccess, onBack }) {
  const { items, total, clearCart } = useCart()
  const { isDark } = useTheme()
  const intl = useIntl()
  const [payMethod, setPayMethod] = useState('card')
  const [customerInfo, setCustomerInfo] = useState({ name: '', email: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [isMockCard, setIsMockCard] = useState(!STRIPE_KEY)
  const [stripeClientSecret, setStripeClientSecret] = useState(null)
  const [mockCard, setMockCard] = useState({ number: '', expiry: '', cvv: '' })

  const fmt = (n) => intl.formatNumber(n, { style: 'currency', currency: 'USD' })

  function triggerSuccess(data) {
    sendConfirmationEmail({ ...data, total, items })
    clearCart()
    onSuccess(data)
  }

  useEffect(() => {
    if (payMethod !== 'card' || !STRIPE_KEY || stripeClientSecret) return
    fetchStripeIntent()
  }, [payMethod])

  async function fetchStripeIntent() {
    setLoading(true)
    try {
      const res = await fetch('/.netlify/functions/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: total, currency: 'usd', items }),
      })
      const data = await res.json()
      if (data.mock || !data.clientSecret) {
        setIsMockCard(true)
      } else {
        setStripeClientSecret(data.clientSecret)
      }
    } catch {
      setIsMockCard(true)
    }
    setLoading(false)
  }

  function validateInfo() {
    const e = {}
    if (!customerInfo.name.trim()) e.name = intl.formatMessage({ id: 'payment.error.name' })
    if (!customerInfo.email.trim() || !customerInfo.email.includes('@'))
      e.email = intl.formatMessage({ id: 'payment.error.email' })
    return e
  }

  async function handleMockSubmit(e) {
    e.preventDefault()
    const infoErrors = validateInfo()
    if (Object.keys(infoErrors).length) { setErrors(infoErrors); return }
    const digits = mockCard.number.replace(/\s/g, '')
    if (digits.length < 15) {
      setErrors(p => ({ ...p, card: intl.formatMessage({ id: 'payment.error.card' }) }))
      return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 2000))
    setLoading(false)
    triggerSuccess({
      name: customerInfo.name,
      email: customerInfo.email,
      orderId: 'DEMO-' + Date.now().toString(36).toUpperCase(),
      paymentMethod: 'card',
    })
  }

  function handlePayPalSuccess(data) {
    triggerSuccess({ ...data, paymentMethod: 'paypal' })
  }

  function formatCardNumber(raw) {
    return raw.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
  }
  function formatExpiry(raw) {
    const d = raw.replace(/\D/g, '').slice(0, 4)
    return d.length >= 3 ? d.slice(0, 2) + '/' + d.slice(2) : d
  }

  const inputStyle = (err) => ({
    background: 'var(--bg-input)',
    border: `1px solid ${err ? 'var(--border-danger)' : 'var(--border-input)'}`,
    color: 'var(--text-1)',
    outline: 'none',
    fontFamily: 'var(--font-body)',
  })

  const stripeOptions = stripeClientSecret ? {
    clientSecret: stripeClientSecret,
    appearance: {
      theme: isDark ? 'night' : 'stripe',
      variables: {
        colorPrimary: '#C84B31',
        colorBackground: isDark ? '#1A1917' : '#ffffff',
        colorText: isDark ? '#F0EBE3' : '#1A1A1A',
        colorDanger: '#C84B31',
        fontFamily: 'Inter, system-ui, sans-serif',
        borderRadius: '8px',
        spacingUnit: '4px',
      },
    },
  } : null

  return (
    <div className="flex flex-col gap-5">
      {/* Payment method selector */}
      <PayMethodTabs value={payMethod} onChange={(m) => { setPayMethod(m); setErrors({}) }} />

      {/* ── CARD FLOW ── */}
      {payMethod === 'card' && (
        <>
          {/* Mock banner */}
          {isMockCard && (
            <div className="flex items-start gap-3 px-4 py-3 rounded-lg" style={{ background: 'var(--bg-tag)', border: '1px solid var(--border-brand)' }}>
              <span className="text-sm leading-none mt-0.5 shrink-0" style={{ color: 'var(--text-brand)' }} aria-hidden="true">⚠</span>
              <div>
                <p className="font-semibold text-xs" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-brand)' }}>
                  <FormattedMessage id="payment.mock.title" />
                </p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-3)' }}>
                  <FormattedMessage id="payment.mock.body" />
                </p>
              </div>
            </div>
          )}

          {/* Customer info */}
          <div className="flex flex-col gap-3">
            <h3
              className="font-semibold text-sm"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-1)' }}
            >
              <FormattedMessage id="payment.contact.heading" />
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              <Field
                id="pay-name"
                label={intl.formatMessage({ id: 'payment.name.label' })}
                error={errors.name}
              >
                <input
                  id="pay-name"
                  className="w-full rounded-lg px-3.5 py-2.5 text-sm"
                  style={inputStyle(errors.name)}
                  placeholder={intl.formatMessage({ id: 'payment.name.placeholder' })}
                  value={customerInfo.name}
                  onChange={e => { setCustomerInfo(p => ({ ...p, name: e.target.value })); setErrors(p => ({ ...p, name: '' })) }}
                  autoComplete="name"
                  aria-invalid={errors.name ? 'true' : undefined}
                />
              </Field>
              <Field
                id="pay-email"
                label={intl.formatMessage({ id: 'payment.email.label' })}
                error={errors.email}
              >
                <input
                  id="pay-email"
                  type="email"
                  className="w-full rounded-lg px-3.5 py-2.5 text-sm"
                  style={inputStyle(errors.email)}
                  placeholder={intl.formatMessage({ id: 'payment.email.placeholder' })}
                  value={customerInfo.email}
                  onChange={e => { setCustomerInfo(p => ({ ...p, email: e.target.value })); setErrors(p => ({ ...p, email: '' })) }}
                  autoComplete="email"
                  aria-invalid={errors.email ? 'true' : undefined}
                />
              </Field>
            </div>
          </div>

          {/* Card input area */}
          <div>
            <h3
              className="font-semibold text-sm mb-3"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-1)' }}
            >
              <FormattedMessage id="payment.card.heading" />
            </h3>
            {loading ? (
              <div className="flex items-center justify-center py-8 gap-3">
                <div
                  className="w-5 h-5 rounded-full border-2 border-t-transparent animate-spin"
                  style={{ borderColor: 'var(--border-brand)', borderTopColor: 'transparent' }}
                  aria-hidden="true"
                />
                <span className="text-sm" style={{ color: 'var(--text-3)' }}>
                  <FormattedMessage id="payment.card.loading" />
                </span>
              </div>
            ) : isMockCard ? (
              <MockCardForm
                form={mockCard}
                errors={errors}
                setErrors={setErrors}
                inputStyle={inputStyle}
                onNumberChange={v => setMockCard(p => ({ ...p, number: formatCardNumber(v) }))}
                onExpiryChange={v => setMockCard(p => ({ ...p, expiry: formatExpiry(v) }))}
                onCvvChange={v => setMockCard(p => ({ ...p, cvv: v.replace(/\D/g, '').slice(0, 4) }))}
              />
            ) : stripeOptions ? (
              <Elements stripe={stripePromise} options={stripeOptions}>
                <StripeForm
                  customerInfo={customerInfo}
                  validateInfo={validateInfo}
                  setErrors={setErrors}
                  onSuccess={(data) => triggerSuccess({ ...data, paymentMethod: 'card' })}
                  onBack={onBack}
                  total={total}
                />
              </Elements>
            ) : null}
          </div>

          {/* Action buttons for mock */}
          {isMockCard && (
            <form onSubmit={handleMockSubmit} noValidate>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onBack}
                  disabled={loading}
                  className="flex-1 py-3 rounded-lg text-sm font-medium transition-all duration-150 disabled:opacity-40"
                  style={{
                    fontFamily: 'var(--font-display)',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--text-2)',
                  }}
                >
                  <FormattedMessage id="payment.back" />
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  aria-busy={loading}
                  className="flex-[2] py-3 rounded-lg text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-60"
                  style={{
                    background: 'var(--brand-a)',
                    fontFamily: 'var(--font-display)',
                    boxShadow: 'var(--shadow-brand)',
                  }}
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" aria-hidden="true" />
                      <FormattedMessage id="payment.processing" />
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                      </svg>
                      <FormattedMessage id="payment.submit" />
                      {' '}
                      <span style={{ fontFamily: 'var(--font-mono)' }}>{fmt(total)}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Security note */}
          {!stripeClientSecret && (
            <p className="flex items-center justify-center gap-2 text-xs" style={{ color: 'var(--text-3)' }}>
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              <FormattedMessage id="payment.security" />
            </p>
          )}
        </>
      )}

      {/* ── PAYPAL FLOW ── */}
      {payMethod === 'paypal' && (
        <PayPalSection
          onSuccess={handlePayPalSuccess}
          onBack={onBack}
          total={total}
          items={items}
        />
      )}
    </div>
  )
}

// ── Internal components ────────────────────────────────────────────────

function PayMethodTabs({ value, onChange }) {
  const intl = useIntl()

  return (
    <div
      role="tablist"
      aria-label={intl.formatMessage({ id: 'payment.tab.card' })}
      className="flex gap-0"
      style={{ borderBottom: '1px solid var(--border)' }}
    >
      {[
        {
          id: 'card',
          labelKey: 'payment.tab.card',
          icon: (
            <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
              <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
            </svg>
          ),
        },
        { id: 'paypal', labelKey: 'payment.tab.paypal', icon: null },
      ].map(({ id, labelKey, icon }) => {
        const active = value === id
        return (
          <button
            key={id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(id)}
            className="flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all duration-150"
            style={{
              fontFamily: 'var(--font-display)',
              color: active ? 'var(--text-brand)' : 'var(--text-3)',
              borderBottom: active ? '2px solid var(--brand-a)' : '2px solid transparent',
              marginBottom: '-1px',
              background: 'transparent',
            }}
          >
            {icon}
            {id === 'paypal' && !active ? (
              <span>
                <span style={{ color: '#3b82f6' }}>Pay</span>
                <span style={{ color: '#60a5fa' }}>Pal</span>
              </span>
            ) : (
              intl.formatMessage({ id: labelKey })
            )}
          </button>
        )
      })}
    </div>
  )
}

function MockCardForm({ form, errors, setErrors, inputStyle, onNumberChange, onExpiryChange, onCvvChange }) {
  const intl = useIntl()

  return (
    <div className="flex flex-col gap-3">
      <Field
        id="mock-card"
        label={intl.formatMessage({ id: 'payment.card.number.label' })}
        error={errors.card}
      >
        <input
          id="mock-card"
          className="w-full rounded-lg px-3.5 py-2.5 text-sm"
          style={{ ...inputStyle(errors.card), fontFamily: 'var(--font-mono)' }}
          placeholder={intl.formatMessage({ id: 'payment.card.number.placeholder' })}
          value={form.number}
          onChange={e => { onNumberChange(e.target.value); setErrors(p => ({ ...p, card: '' })) }}
          inputMode="numeric"
          autoComplete="cc-number"
          aria-invalid={errors.card ? 'true' : undefined}
        />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field id="mock-expiry" label={intl.formatMessage({ id: 'payment.card.expiry.label' })}>
          <input
            id="mock-expiry"
            className="w-full rounded-lg px-3.5 py-2.5 text-sm"
            style={{ ...inputStyle(false), fontFamily: 'var(--font-mono)' }}
            placeholder={intl.formatMessage({ id: 'payment.card.expiry.placeholder' })}
            value={form.expiry}
            onChange={e => onExpiryChange(e.target.value)}
            inputMode="numeric"
            autoComplete="cc-exp"
          />
        </Field>
        <Field id="mock-cvv" label={intl.formatMessage({ id: 'payment.card.cvc.label' })}>
          <input
            id="mock-cvv"
            className="w-full rounded-lg px-3.5 py-2.5 text-sm"
            style={{ ...inputStyle(false), fontFamily: 'var(--font-mono)' }}
            placeholder={intl.formatMessage({ id: 'payment.card.cvc.placeholder' })}
            value={form.cvv}
            onChange={e => onCvvChange(e.target.value)}
            inputMode="numeric"
            autoComplete="cc-csc"
          />
        </Field>
      </div>
    </div>
  )
}

function StripeForm({ customerInfo, validateInfo, setErrors, onSuccess, onBack, total }) {
  const stripe = useStripe()
  const elements = useElements()
  const intl = useIntl()
  const [loading, setLoading] = useState(false)
  const [stripeError, setStripeError] = useState(null)
  const [ready, setReady] = useState(false)

  const fmt = (n) => intl.formatNumber(n, { style: 'currency', currency: 'USD' })

  async function handleSubmit(e) {
    e.preventDefault()
    const infoErrors = validateInfo()
    if (Object.keys(infoErrors).length) { setErrors(infoErrors); return }
    if (!stripe || !elements) return

    setLoading(true)
    setStripeError(null)

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.href,
        payment_method_data: {
          billing_details: { name: customerInfo.name, email: customerInfo.email },
        },
      },
      redirect: 'if_required',
    })

    setLoading(false)

    if (error) {
      setStripeError(error.message)
    } else if (paymentIntent?.status === 'succeeded') {
      onSuccess({
        name: customerInfo.name,
        email: customerInfo.email,
        orderId: paymentIntent.id.slice(-8).toUpperCase(),
      })
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-4" style={{ minHeight: '120px' }}>
        <PaymentElement onReady={() => setReady(true)} options={{ layout: 'tabs' }} />
      </div>

      {stripeError && (
        <p
          className="text-xs mb-3 text-center"
          style={{ color: 'var(--text-danger)' }}
          role="alert"
        >
          {stripeError}
        </p>
      )}

      <div className="flex gap-3 mt-4">
        <button
          type="button"
          onClick={onBack}
          disabled={loading}
          className="flex-1 py-3 rounded-lg text-sm font-medium transition-all duration-150 disabled:opacity-40"
          style={{
            fontFamily: 'var(--font-display)',
            border: '1px solid var(--border-strong)',
            color: 'var(--text-2)',
          }}
        >
          <FormattedMessage id="payment.back" />
        </button>
        <button
          type="submit"
          disabled={loading || !ready}
          aria-busy={loading}
          className="flex-[2] py-3 rounded-lg text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-60"
          style={{
            background: 'var(--brand-a)',
            fontFamily: 'var(--font-display)',
            boxShadow: 'var(--shadow-brand)',
          }}
        >
          {loading ? (
            <>
              <div className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" aria-hidden="true" />
              <FormattedMessage id="payment.processing" />
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              <FormattedMessage id="payment.submit" />
              {' '}
              <span style={{ fontFamily: 'var(--font-mono)' }}>{fmt(total)}</span>
            </>
          )}
        </button>
      </div>

      <p className="flex items-center justify-center gap-2 text-xs mt-4" style={{ color: 'var(--text-3)' }}>
        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
        </svg>
        <FormattedMessage id="payment.security" />
      </p>
    </form>
  )
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs mb-1.5 font-medium"
        style={{ fontFamily: 'var(--font-display)', color: 'var(--text-2)' }}
      >
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs mt-1.5" style={{ color: 'var(--text-danger)' }}>
          {error}
        </p>
      )}
    </div>
  )
}
