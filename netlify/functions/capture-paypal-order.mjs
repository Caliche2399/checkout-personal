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

  let orderID
  try {
    orderID = JSON.parse(event.body || '{}').orderID
  } catch {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid JSON' }) }
  }

  if (!orderID) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Missing orderID' }) }
  }

  const clientId = process.env.PAYPAL_CLIENT_ID
  const secret = process.env.PAYPAL_CLIENT_SECRET

  if (!clientId || !secret) {
    return { statusCode: 200, headers, body: JSON.stringify({ mock: true }) }
  }

  try {
    const token = await getAccessToken(clientId, secret)
    const res = await fetch(`${PAYPAL_BASE}/v2/checkout/orders/${orderID}/capture`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
    const capture = await res.json()

    if (capture.status === 'COMPLETED') {
      return { statusCode: 200, headers, body: JSON.stringify(capture) }
    }
    return { statusCode: 500, headers, body: JSON.stringify({ error: capture.message || 'Capture failed' }) }
  } catch (err) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: err.message }) }
  }
}
