import { FormattedMessage } from 'react-intl'

export default function PaymentBanner() {
  return (
    <section
      id="faq"
      className="py-20 px-4 sm:px-6"
      style={{ background: '#1A1917' }}
    >
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-8">

        {/* Lock icon */}
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(200,75,49,0.15)', border: '1px solid rgba(200,75,49,0.30)' }}
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={{ color: '#E06B4F' }} aria-hidden="true">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
        </div>

        {/* Headline */}
        <div className="flex flex-col gap-3">
          <h2
            className="text-3xl sm:text-4xl font-bold"
            style={{ fontFamily: 'var(--font-display)', color: '#F0EBE3' }}
          >
            <FormattedMessage id="banner.headline" />
          </h2>
          <p className="text-base max-w-lg mx-auto" style={{ color: '#6E6050' }}>
            <FormattedMessage id="banner.body" />
          </p>
        </div>

        {/* Payment method logos */}
        <div className="flex items-center gap-6 flex-wrap justify-center">
          {/* Stripe wordmark */}
          <div
            className="flex items-center gap-2 px-5 py-3 rounded-lg"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <svg width="48" height="20" viewBox="0 0 60 25" fill="none" aria-label="Stripe" role="img">
              <path d="M5.8 10.1c0-1.2 1-1.7 2.6-1.7 2.3 0 5.2.7 7.5 1.9V4.6C13.5 3.5 11 3 8.4 3 3.5 3 0 5.6 0 10.4c0 7.6 10.5 6.4 10.5 9.7 0 1.4-1.2 1.9-2.9 1.9-2.5 0-5.7-.9-8.3-2.6V25c2.8 1.2 5.7 1.8 8.3 1.8 5.1 0 8.6-2.5 8.6-7.4-.1-8.3-10.4-6.7-10.4-9.3zM28.8 4.5L23 17.8V4.5h-5v20.7h5.8l5.8-13.3v13.3h5V4.5h-5.8zm16 5.7c-1.7 0-2.6.4-2.6 1.4 0 2.5 8.6.9 8.6 8.7 0 4.8-3.4 7-8.3 7-2.7 0-5.6-.6-8-1.8V20c2.4 1.5 5.3 2.2 8 2.2 1.7 0 2.9-.5 2.9-1.8 0-2.8-8.6-1.1-8.6-8.7 0-4.8 3.2-7.1 8.1-7.1 2.5 0 5 .5 7.3 1.4v5.4c-2.1-1.3-4.6-2.2-7.4-2.2z" fill="#F0EBE3"/>
            </svg>
          </div>

          <span style={{ color: 'rgba(255,255,255,0.15)', fontSize: '1.25rem' }}>|</span>

          {/* PayPal wordmark */}
          <div
            className="flex items-center gap-2 px-5 py-3 rounded-lg"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <span
              className="font-bold text-lg tracking-tight"
              style={{ fontFamily: 'var(--font-display)', color: '#F0EBE3' }}
              aria-label="PayPal"
            >
              Pay<span style={{ color: '#60A5FA' }}>Pal</span>
            </span>
          </div>
        </div>

        {/* Security badge */}
        <div className="flex items-center gap-2">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" style={{ color: '#4ABA5A' }} aria-hidden="true">
            <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span className="text-xs" style={{ fontFamily: 'var(--font-mono)', color: '#4A4035' }}>
            <FormattedMessage id="banner.badge" />
          </span>
        </div>

      </div>
    </section>
  )
}
