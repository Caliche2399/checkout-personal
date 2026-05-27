import { useIntl, FormattedMessage } from 'react-intl'

export default function TestimonialsSection() {
  const intl = useIntl()

  const testimonials = [0, 1, 2].map(i => ({
    quote: intl.formatMessage({ id: `testimonials.${i}.quote` }),
    name: intl.formatMessage({ id: `testimonials.${i}.name` }),
    role: intl.formatMessage({ id: `testimonials.${i}.role` }),
    initials: intl.formatMessage({ id: `testimonials.${i}.initials` }),
  }))

  return (
    <section
      id="caracteristicas"
      className="py-20"
      style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="mb-12">
          <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-brand)' }}
          >
            <FormattedMessage id="testimonials.label" />
          </span>
          <h2
            className="text-3xl font-semibold mt-2"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-1)' }}
          >
            <FormattedMessage id="testimonials.heading" />
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ quote, name, role, initials }) => (
            <div
              key={name}
              className="flex flex-col gap-5 p-6 rounded-xl"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
            >
              {/* Stars */}
              <div
                className="flex gap-0.5"
                aria-label={intl.formatMessage({ id: 'testimonials.stars' })}
                role="img"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={{ color: 'var(--brand-a)' }} aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote mark + text */}
              <div className="flex-1">
                <span
                  className="text-5xl font-bold leading-none block mb-2 -mt-1"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--brand-a)', lineHeight: 1 }}
                  aria-hidden="true"
                >
                  "
                </span>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>
                  {quote}
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                  style={{ background: 'var(--brand-a)', fontFamily: 'var(--font-display)' }}
                  aria-hidden="true"
                >
                  {initials}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-1)' }}>
                    {name}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-3)' }}>{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
