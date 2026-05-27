import { useIntl, FormattedMessage } from 'react-intl'
import { products } from '../data/products'
import ProductCard from './ProductCard'

export default function ProductGrid() {
  const intl = useIntl()

  return (
    <section id="productos" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
      <div className="flex items-baseline justify-between mb-10" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1.25rem' }}>
        <h2
          className="text-3xl font-semibold"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--text-1)' }}
        >
          <FormattedMessage id="products.heading" />
        </h2>
        <span
          className="text-sm tabular-nums"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-3)' }}
        >
          {intl.formatMessage({ id: 'products.count' }, { count: products.length })}
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  )
}
