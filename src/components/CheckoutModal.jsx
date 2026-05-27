import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useIntl, FormattedMessage } from 'react-intl'
import { useCart } from '../context/CartContext'
import StepIndicator from './StepIndicator'
import CartStep from './CartStep'
import PaymentStep from './PaymentStep'
import SuccessStep from './SuccessStep'

const flipVariants = {
  enter: (dir) => ({
    rotateY: dir > 0 ? -75 : 75,
    opacity: 0,
    scale: 0.94,
  }),
  center: {
    rotateY: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir) => ({
    rotateY: dir > 0 ? 75 : -75,
    opacity: 0,
    scale: 0.94,
  }),
}

export default function CheckoutModal({ open, onClose }) {
  const [step, setStep] = useState(1)
  const [direction, setDirection] = useState(1)
  const [orderData, setOrderData] = useState(null)
  const { total } = useCart()
  const intl = useIntl()

  const steps = [
    intl.formatMessage({ id: 'step.cart' }),
    intl.formatMessage({ id: 'step.payment' }),
  ]

  useEffect(() => {
    if (open) { setStep(1); setDirection(1) }
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  function goTo(nextStep) {
    setDirection(nextStep > step ? 1 : -1)
    setStep(nextStep)
  }

  function handleSuccess(data) {
    setOrderData({ ...data, total })
    setDirection(1)
    setStep(3)
  }

  function handleClose() {
    onClose()
    setTimeout(() => { setStep(1); setOrderData(null) }, 500)
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={intl.formatMessage({ id: 'checkout.title' })}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 cursor-pointer"
            style={{
              background: 'var(--bg-overlay)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={handleClose}
            aria-hidden="true"
          />

          {/* Modal panel */}
          <motion.div
            className="relative z-10 w-full sm:max-w-xl sm:rounded-2xl"
            style={{
              background: 'var(--bg-modal)',
              border: '1px solid var(--border-strong)',
              borderTop: '3px solid var(--brand-a)',
              maxHeight: '95svh',
              overflowY: 'auto',
              boxShadow: '0 32px 96px rgba(0,0,0,0.24), 0 8px 32px rgba(0,0,0,0.12)',
            }}
            initial={{ opacity: 0, y: 56, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
          >
            <div className="px-5 py-6 sm:px-8 sm:py-8">

              {/* Header */}
              <div className="flex items-center justify-between mb-7">
                <AnimatePresence mode="wait">
                  <motion.h2
                    key={step === 3 ? 'confirmed' : 'checkout'}
                    className="font-semibold text-lg"
                    style={{ fontFamily: 'var(--font-display)', color: 'var(--text-1)' }}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                  >
                    {step === 3
                      ? <FormattedMessage id="checkout.confirmed.title" />
                      : <FormattedMessage id="checkout.title" />
                    }
                  </motion.h2>
                </AnimatePresence>

                <motion.button
                  onClick={handleClose}
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ border: '1px solid var(--border)', color: 'var(--text-3)' }}
                  aria-label={intl.formatMessage({ id: 'checkout.close' })}
                  whileHover={{ scale: 1.08, color: 'var(--text-1)' }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>
              </div>

              {/* Step indicator (hidden on success) */}
              <AnimatePresence>
                {step <= 2 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginBottom: 0 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.28, ease: 'easeInOut' }}
                    style={{ overflow: 'hidden' }}
                  >
                    <StepIndicator current={step} steps={steps} />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 3D flip content area */}
              <div style={{ perspective: '1100px' }}>
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={step}
                    custom={direction}
                    variants={flipVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      rotateY: { duration: 0.36, ease: [0.4, 0, 0.2, 1] },
                      opacity:  { duration: 0.18 },
                      scale:    { duration: 0.36, ease: [0.4, 0, 0.2, 1] },
                    }}
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    {step === 1 && (
                      <CartStep onContinue={() => goTo(2)} onClose={handleClose} />
                    )}
                    {step === 2 && (
                      <PaymentStep onSuccess={handleSuccess} onBack={() => goTo(1)} />
                    )}
                    {step === 3 && orderData && (
                      <SuccessStep orderData={orderData} onClose={handleClose} />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
