const PAYPAL_BASE = 'https://api-m.sandbox.paypal.com'

async function getAccessToken(clientId, secret) {
  const creds = Buffer.from(`${clientId}:${secret}`).toString('base64')
  const res = await fetch(`${PAYPAL_BASE}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${creds}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  })
  const data = await res.json()
  return data.access_token
}

export const handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
  }

  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers, body: '' }
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) }

  let amount, currency
  try {
    const body = JSON.parse(event.body || '{}')
    amount = Number(body.amount)
    currency = (body.currency || 'USD').toUpperCase()
  } catch {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid JSON' }) }
  }

  if (!amount || amount < 0.01) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid amount' }) }
  }

  const clientId = process.env.PAYPAL_CLIENT_ID
  const secret = process.env.PAYPAL_CLIENT_SECRET

  if (!clientId || !secret) {
    return { statusCode: 200, headers, body: JSON.stringify({ id: null, mock: true }) }
  }

  try {
    const token = await getAccessToken(clientId, secret)
    const res = await fetch(`${PAYPAL_BASE}/v2/checkout/orders`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'PayPal-Request-Id': `paykit-${Date.now()}`,
      },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [{
          amount: { currency_code: currency, value: amount.toFixed(2) },
          description: 'PayKit Demo',
        }],
        application_context: {
          brand_name: 'PayKit Demo',
          shipping_preference: 'NO_SHIPPING',
          user_action: 'PAY_NOW',
        },
      }),
    })
    const order = await res.json()
    if (order.id) return { statusCode: 200, headers, body: JSON.stringify({ id: order.id }) }
    return { statusCode: 500, headers, body: JSON.stringify({ error: order.message || 'PayPal order creation failed' }) }
  } catch (err) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: err.message }) }
  }
}
