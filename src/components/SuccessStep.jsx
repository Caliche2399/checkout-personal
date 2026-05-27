import { useIntl, FormattedMessage } from 'react-intl'
import { motion } from 'framer-motion'

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 340, damping: 28 } },
}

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
    <motion.div
      className="flex flex-col items-center text-center gap-6 py-4"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      {/* Animated check icon */}
      <motion.div
        className="relative"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 380, damping: 24, delay: 0.05 }}
      >
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{ background: 'var(--bg-tag)', border: '2px solid var(--brand-a)' }}
        >
          <svg
            className="w-9 h-9"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ color: 'var(--brand-a)' }}
            aria-hidden="true"
          >
            <motion.path
              d="M5 13l4 4L19 7"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
            />
          </svg>
        </div>
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ background: 'var(--brand-a)' }}
          initial={{ opacity: 0.35, scale: 1 }}
          animate={{ opacity: 0, scale: 1.5 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          aria-hidden="true"
        />
      </motion.div>

      {/* Headline + subtext */}
      <motion.div variants={itemVariants}>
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
      </motion.div>

      {/* Order detail rows */}
      <motion.div
        className="w-full rounded-xl p-5 flex flex-col gap-0 text-sm"
        style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}
        variants={itemVariants}
      >
        {rows.map(({ label, value }, idx) => (
          <motion.div
            key={label}
            className="flex justify-between items-center py-2.5"
            style={{ borderBottom: idx < rows.length - 1 ? '1px solid var(--border)' : 'none' }}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + idx * 0.07, type: 'spring', stiffness: 340, damping: 28 }}
          >
            <span style={{ color: 'var(--text-3)' }}>{label}</span>
            {value}
          </motion.div>
        ))}
      </motion.div>

      {/* Sandbox note */}
      <motion.p
        className="text-xs max-w-xs"
        style={{ color: 'var(--text-3)' }}
        variants={itemVariants}
      >
        <FormattedMessage id={isPayPal ? 'success.sandbox.paypal' : 'success.sandbox.card'} />
      </motion.p>

      {/* Close button */}
      <motion.button
        onClick={onClose}
        className="w-full py-3.5 rounded-lg font-semibold text-sm transition-colors duration-150 active:scale-[0.98]"
        style={{
          fontFamily: 'var(--font-display)',
          background: 'transparent',
          border: '1px solid var(--border-strong)',
          color: 'var(--text-2)',
        }}
        variants={itemVariants}
        whileHover={{ borderColor: 'var(--border-brand)', color: 'var(--text-brand)' }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      >
        <FormattedMessage id="success.back" />
      </motion.button>
    </motion.div>
  )
}
