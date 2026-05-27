import { useIntl } from 'react-intl'
import { motion, AnimatePresence } from 'framer-motion'

export default function StepIndicator({ current, steps }) {
  const intl = useIntl()

  return (
    <nav aria-label={intl.formatMessage({ id: 'checkout.title' })} className="mb-8">
      <ol className="flex items-center gap-0 list-none m-0 p-0">
        {steps.map((label, i) => {
          const n = i + 1
          const isCompleted = n < current
          const isCurrent = n === current
          return (
            <li key={n} className="flex items-center">
              <div className="flex items-center gap-2.5">
                {/* Step circle */}
                <motion.div
                  aria-current={isCurrent ? 'step' : undefined}
                  className="flex items-center justify-center w-7 h-7 rounded-full text-xs font-semibold shrink-0 overflow-hidden"
                  style={{ fontFamily: 'var(--font-display)' }}
                  animate={
                    isCompleted
                      ? { scale: 1, backgroundColor: 'var(--brand-a)', borderColor: 'var(--brand-a)', color: '#fff' }
                      : isCurrent
                      ? { scale: 1.1, backgroundColor: 'transparent', borderColor: 'var(--brand-a)', color: 'var(--text-brand)' }
                      : { scale: 1, backgroundColor: 'transparent', borderColor: 'var(--border-strong)', color: 'var(--text-3)' }
                  }
                  transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                  initial={false}
                >
                  <motion.div
                    style={{
                      border: isCurrent ? '2px solid var(--brand-a)' : isCompleted ? 'none' : '1px solid var(--border-strong)',
                      borderRadius: '100%',
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <AnimatePresence mode="wait">
                      {isCompleted ? (
                        <motion.svg
                          key="check"
                          className="w-3.5 h-3.5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                          initial={{ scale: 0, rotate: -45 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0, rotate: 45 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                        >
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          <title>{label} {intl.formatMessage({ id: 'step.completed' })}</title>
                        </motion.svg>
                      ) : (
                        <motion.span
                          key="number"
                          aria-hidden="true"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                        >
                          {n}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>

                {/* Label */}
                <motion.span
                  className="text-xs font-medium"
                  style={{ fontFamily: 'var(--font-display)' }}
                  animate={{ color: isCurrent ? 'var(--text-1)' : 'var(--text-3)' }}
                  transition={{ duration: 0.2 }}
                >
                  {label}
                </motion.span>
              </div>

              {/* Connector line with fill animation */}
              {n < steps.length && (
                <div
                  aria-hidden="true"
                  className="mx-4 shrink-0 relative"
                  style={{ height: '1px', width: '2.5rem', background: 'var(--border-strong)' }}
                >
                  <motion.div
                    className="absolute inset-0"
                    style={{ background: 'var(--brand-a)', originX: 0 }}
                    animate={{ scaleX: isCompleted ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  />
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
