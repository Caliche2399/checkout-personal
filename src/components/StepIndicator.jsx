import { useIntl } from 'react-intl'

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
                {/* Step number/check */}
                <div
                  aria-current={isCurrent ? 'step' : undefined}
                  className="flex items-center justify-center w-7 h-7 rounded-full text-xs font-semibold transition-all duration-200 shrink-0"
                  style={
                    isCompleted
                      ? { background: 'var(--brand-a)', color: '#fff', fontFamily: 'var(--font-display)' }
                      : isCurrent
                      ? { background: 'transparent', border: '2px solid var(--brand-a)', color: 'var(--text-brand)', fontFamily: 'var(--font-display)' }
                      : { background: 'transparent', border: '1px solid var(--border-strong)', color: 'var(--text-3)', fontFamily: 'var(--font-display)' }
                  }
                >
                  {isCompleted ? (
                    <>
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="sr-only">
                        {label} {intl.formatMessage({ id: 'step.completed' })}
                      </span>
                    </>
                  ) : (
                    <span aria-hidden="true">{n}</span>
                  )}
                </div>

                {/* Label */}
                <span
                  className="text-xs font-medium"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: isCurrent ? 'var(--text-1)' : 'var(--text-3)',
                  }}
                >
                  {label}
                </span>
              </div>

              {/* Connector line */}
              {n < steps.length && (
                <div
                  aria-hidden="true"
                  className="mx-4 flex-1"
                  style={{
                    height: '1px',
                    width: '2.5rem',
                    background: isCompleted ? 'var(--brand-a)' : 'var(--border-strong)',
                  }}
                />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
