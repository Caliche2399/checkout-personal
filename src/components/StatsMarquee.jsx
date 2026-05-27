import { useIntl } from 'react-intl'

export default function StatsMarquee() {
  const intl = useIntl()

  const stats = [0, 1, 2, 3, 4, 5, 6, 7].map(i =>
    intl.formatMessage({ id: `stats.${i}` })
  )
  const items = [...stats, ...stats]

  return (
    <div
      className="overflow-hidden py-3 select-none"
      style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)' }}
      aria-hidden="true"
    >
      <div
        className="flex gap-0 whitespace-nowrap"
        style={{ animation: 'marquee 28s linear infinite' }}
        onMouseEnter={e => e.currentTarget.style.animationPlayState = 'paused'}
        onMouseLeave={e => e.currentTarget.style.animationPlayState = 'running'}
      >
        {items.map((stat, i) => (
          <span key={i} className="inline-flex items-center gap-3">
            <span
              className="text-sm font-medium px-4"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-2)' }}
            >
              {stat}
            </span>
            <span
              className="text-xs"
              style={{ color: 'var(--brand-a)', fontWeight: 700 }}
            >
              ·
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
