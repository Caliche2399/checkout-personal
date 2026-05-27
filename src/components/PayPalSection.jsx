import { useState } from 'react'
import { useIntl, FormattedMessage } from 'react-intl'
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js'

const PAYPAL_CLIENT_ID = import.meta.env.VITE_PAYPAL_CLIENT_ID

export default function PayPalSection({ onSuccess, onBack, total, items }) {
  const intl = useIntl()
  const isMock = !PAYPAL_CLIENT_ID
  const fmt = (n) => intl.formatNumber(n, { style: 'currency', currency: 'USD' })

  return (
    <div className="flex flex-col gap-5">
      {/* Mock mode notice */}
      {isMock && (
        <div className="flex items-start gap-3 px-4 py-3 rounded-xl" style={{ background: 'var(--bg-tag)', border: '1px solid var(--border-brand)' }}>
          <span className="text-base leading-none mt-0.5 shrink-0" style={{ color: 'var(--text-brand)' }} aria-hidden="true">⚠️</span>
          <div>
            <p className="font-medium text-xs" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-brand)' }}>
              <FormattedMessage id="paypal.mock.title" />
            </p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-3)' }}>
              <FormattedMessage id="paypal.mock.body" />
            </p>
          </div>
        </div>
      )}

      {/* Info box */}
      <div className="flex items-start gap-3 px-4 py-4 rounded-xl" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}>
        <PayPalLogo />
        <div>
          <p className="text-sm font-semibold mb-0.5" style={{ color: 'var(--text-1)' }}>
            <FormattedMessage id="paypal.info.title" />
          </p>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-3)' }}>
            <FormattedMessage id={isMock ? 'paypal.info.body.mock' : 'paypal.info.body.real'} />
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div>
        {isMock ? (
          <MockPayPalButton onSuccess={onSuccess} total={total} fmt={fmt} />
        ) : (
          <RealPayPalButtons onSuccess={onSuccess} total={total} items={items} />
        )}
      </div>

      {/* Back */}
      <button
        onClick={onBack}
        className="w-full py-3 rounded-xl text-sm font-medium transition-all"
        style={{ border: '1px solid var(--border)', color: 'var(--text-2)' }}
      >
        <FormattedMessage id="paypal.back" />
      </button>

      {/* Security note */}
      <div className="flex items-center justify-center gap-2 text-xs" style={{ color: 'var(--text-3)' }}>
        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
        </svg>
        <FormattedMessage id="paypal.security" />
      </div>
    </div>
  )
}

function RealPayPalButtons({ onSuccess, total, items }) {
  const intl = useIntl()
  const [paypalError, setPaypalError] = useState(null)

  async function createOrder() {
    setPaypalError(null)
    const res = await fetch('/.netlify/functions/create-paypal-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: total, currency: 'USD', items }),
    })
    const data = await res.json()
    if (!data.id) throw new Error(data.error || intl.formatMessage({ id: 'paypal.error.generic' }))
    return data.id
  }

  async function onApprove(data) {
    const res = await fetch('/.netlify/functions/capture-paypal-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderID: data.orderID }),
    })
    const capture = await res.json()
    if (capture.mock) {
      onSuccess({
        name: intl.formatMessage({ id: 'paypal.mock.user' }),
        email: '',
        orderId: 'PP-' + Date.now().toString(36).toUpperCase(),
      })
      return
    }
    const payer = capture.payer
    const givenName = payer?.name?.given_name ?? ''
    const surname = payer?.name?.surname ?? ''
    onSuccess({
      name: [givenName, surname].filter(Boolean).join(' ') || intl.formatMessage({ id: 'paypal.mock.user' }),
      email: payer?.email_address ?? '',
      orderId: capture.id?.slice(-8).toUpperCase() ?? 'PP-' + Date.now().toString(36).toUpperCase(),
    })
  }

  return (
    <PayPalScriptProvider options={{ clientId: PAYPAL_CLIENT_ID, currency: 'USD', intent: 'capture' }}>
      <div className="rounded-xl overflow-hidden">
        <PayPalButtons
          style={{ layout: 'vertical', color: 'gold', shape: 'rect', label: 'paypal', height: 48, tagline: false }}
          createOrder={createOrder}
          onApprove={onApprove}
          onError={(err) => setPaypalError(err.message || intl.formatMessage({ id: 'paypal.error.generic' }))}
          onCancel={() => setPaypalError(intl.formatMessage({ id: 'paypal.error.cancel' }))}
          forceReRender={[total]}
        />
      </div>
      {paypalError && (
        <p className="text-xs mt-3 text-center" role="alert" style={{ color: 'var(--text-danger)' }}>
          {paypalError}
        </p>
      )}
    </PayPalScriptProvider>
  )
}

function MockPayPalButton({ onSuccess, total, fmt }) {
  const intl = useIntl()
  const [loading, setLoading] = useState(false)

  async function handleClick() {
    setLoading(true)
    await new Promise(r => setTimeout(r, 2200))
    setLoading(false)
    onSuccess({
      name: intl.formatMessage({ id: 'paypal.mock.user' }),
      email: 'sandbox@paypal.com',
      orderId: 'PP-' + Date.now().toString(36).toUpperCase(),
    })
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      aria-busy={loading}
      className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-70"
      style={{ background: loading ? '#e6a800' : '#ffc439', color: '#003087' }}
    >
      {loading ? (
        <>
          <div className="w-4 h-4 rounded-full border-2 border-blue-900/30 border-t-blue-900 animate-spin" aria-hidden="true" />
          <span><FormattedMessage id="paypal.btn.processing" /></span>
        </>
      ) : (
        <>
          <PayPalMark />
          <FormattedMessage id="paypal.btn.pay" values={{ total: fmt(total) }} />
        </>
      )}
    </button>
  )
}

function PayPalLogo() {
  return (
    <span className="shrink-0 mt-0.5 flex items-center">
      <svg width="60" height="16" viewBox="0 0 60 16" fill="none" aria-label="PayPal logo">
        <text x="0" y="13" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="14" fill="#003087">Pay</text>
        <text x="26" y="13" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="14" fill="#009cde">Pal</text>
      </svg>
    </span>
  )
}

function PayPalMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect width="20" height="20" rx="4" fill="#009cde" />
      <path d="M5 4h5.5C12.5 4 14 5.2 13.5 7 13 8.8 11.5 10 9.5 10H7.5L7 13H5L5 4Z" fill="white" />
      <path d="M7.5 8H9C9.8 8 10.2 7.6 10.2 7S9.8 6 9 6H7.8L7.5 8Z" fill="#009cde" />
    </svg>
  )
}
