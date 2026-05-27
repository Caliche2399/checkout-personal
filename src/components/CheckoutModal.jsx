import { useState, useEffect } from 'react'
import { useIntl, FormattedMessage } from 'react-intl'
import { useCart } from '../context/CartContext'
import StepIndicator from './StepIndicator'
import CartStep from './CartStep'
import PaymentStep from './PaymentStep'
import SuccessStep from './SuccessStep'

export default function CheckoutModal({ open, onClose }) {
  const [step, setStep] = useState(1)
  const [orderData, setOrderData] = useState(null)
  const { total } = useCart()
  const intl = useIntl()

  const steps = [
    intl.formatMessage({ id: 'step.cart' }),
    intl.formatMessage({ id: 'step.payment' }),
  ]

  useEffect(() => {
    if (open) setStep(1)
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  function handleSuccess(data) {
    setOrderData({ ...data, total })
    setStep(3)
  }

  function handleClose() {
    onClose()
    setTimeout(() => { setStep(1); setOrderData(null) }, 300)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={intl.formatMessage({ id: 'checkout.title' })}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 cursor-pointer"
        style={{ background: 'var(--bg-overlay)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)' }}
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Modal panel */}
      <div
        className="relative z-10 w-full sm:max-w-xl sm:rounded-2xl overflow-hidden"
        style={{
          background: 'var(--bg-modal)',
          border: '1px solid var(--border-strong)',
          borderTop: '3px solid var(--brand-a)',
          maxHeight: '95svh',
          overflowY: 'auto',
          boxShadow: '0 24px 80px rgba(0,0,0,0.18)',
        }}
      >
        <div className="px-5 py-6 sm:px-8 sm:py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-7">
            <h2
              className="font-semibold text-lg"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-1)' }}
            >
              {step === 3
                ? <FormattedMessage id="checkout.confirmed.title" />
                : <FormattedMessage id="checkout.title" />
              }
            </h2>
            <button
              onClick={handleClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
              style={{ border: '1px solid var(--border)', color: 'var(--text-3)' }}
              aria-label={intl.formatMessage({ id: 'checkout.close' })}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--text-1)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-3)'}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {step <= 2 && <StepIndicator current={step} steps={steps} />}

          {step === 1 && <CartStep onContinue={() => setStep(2)} onClose={handleClose} />}
          {step === 2 && <PaymentStep onSuccess={handleSuccess} onBack={() => setStep(1)} />}
          {step === 3 && orderData && <SuccessStep orderData={orderData} onClose={handleClose} />}
        </div>
      </div>
    </div>
  )
}
