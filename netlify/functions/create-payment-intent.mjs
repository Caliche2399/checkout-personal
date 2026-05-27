export const handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
  }

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' }
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) }
  }

  let amount, currency, items
  try {
    const body = JSON.parse(event.body || '{}')
    amount = body.amount
    currency = body.currency || 'usd'
    items = body.items || []
  } catch {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid JSON' }) }
  }

  if (!amount || amount < 0.5) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid amount' }) }
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    // Demo/mock mode — no real Stripe key configured
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ clientSecret: null, mock: true }),
    }
  }

  try {
    const { default: Stripe } = await import('stripe')
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency,
      automatic_payment_methods: { enabled: true },
      metadata: {
        items: JSON.stringify(items.slice(0, 5).map(i => `${i.qty}x ${i.name}`)),
      },
    })

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ clientSecret: paymentIntent.client_secret }),
    }
  } catch (err) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: err.message }),
    }
  }
}
