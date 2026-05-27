const fmt = (n) =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'USD' }).format(n)

function buildHtml({ name, orderId, total, items = [], paymentMethod }) {
  const methodLabel =
    paymentMethod === 'paypal' ? 'PayPal' : 'Tarjeta de crédito'

  const itemsRows = items
    .map(
      (item) => `
      <tr>
        <td style="padding:8px 0;color:#4A4035;font-size:14px;">${item.qty}× ${item.name}</td>
        <td style="padding:8px 0;color:#1A1A1A;font-size:14px;text-align:right;font-family:monospace;white-space:nowrap;">
          ${fmt(item.price * item.qty)}
        </td>
      </tr>`
    )
    .join('')

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Confirmación de pedido — PayKit</title>
</head>
<body style="margin:0;padding:0;background:#F2EFE8;font-family:system-ui,-apple-system,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center" style="padding:40px 16px;">

        <!-- Card -->
        <table role="presentation" width="100%" style="max-width:540px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid rgba(26,26,26,0.10);">

          <!-- Top accent + logo -->
          <tr>
            <td style="border-top:3px solid #C84B31;padding:28px 36px 20px;">
              <span style="font-size:22px;font-weight:800;letter-spacing:-0.5px;color:#1A1A1A;">PAY<span style="color:#C84B31;">KIT</span></span>
            </td>
          </tr>

          <!-- Hero -->
          <tr>
            <td style="padding:0 36px 28px;">
              <h1 style="margin:0 0 6px;font-size:26px;font-weight:700;color:#1A1A1A;letter-spacing:-0.4px;">¡Pago confirmado!</h1>
              <p style="margin:0;font-size:15px;color:#4A4035;line-height:1.5;">
                Hola <strong style="color:#1A1A1A;">${name}</strong>, tu pedido ha sido procesado correctamente.
              </p>
            </td>
          </tr>

          <!-- Order summary box -->
          <tr>
            <td style="padding:0 36px 28px;">
              <table role="presentation" width="100%" style="background:#F2EFE8;border-radius:10px;padding:20px 24px;border-collapse:collapse;">

                <!-- Order ID -->
                <tr>
                  <td style="padding:0 0 16px;border-bottom:1px solid rgba(26,26,26,0.10);" colspan="2">
                    <span style="font-size:12px;color:#8A7E72;text-transform:uppercase;letter-spacing:0.6px;">Orden #</span><br />
                    <span style="font-family:monospace;font-size:16px;font-weight:700;color:#1A1A1A;letter-spacing:1px;">${orderId}</span>
                  </td>
                </tr>

                <!-- Items -->
                ${
                  itemsRows
                    ? `<tr><td colspan="2" style="padding-top:12px;">
                        <table role="presentation" width="100%" style="border-collapse:collapse;">
                          ${itemsRows}
                        </table>
                       </td></tr>`
                    : ''
                }

                <!-- Total -->
                <tr>
                  <td colspan="2" style="padding-top:16px;border-top:1px solid rgba(26,26,26,0.12);">
                    <table role="presentation" width="100%" style="border-collapse:collapse;">
                      <tr>
                        <td style="font-size:15px;font-weight:700;color:#1A1A1A;">Total</td>
                        <td style="font-family:monospace;font-size:18px;font-weight:800;color:#C84B31;text-align:right;">${fmt(total)}</td>
                      </tr>
                    </table>
                  </td>
                </tr>

              </table>
            </td>
          </tr>

          <!-- Payment method + sandbox note -->
          <tr>
            <td style="padding:0 36px 28px;">
              <table role="presentation" width="100%" style="border-collapse:collapse;">
                <tr>
                  <td style="padding:14px 18px;background:#fff8f6;border:1px solid rgba(200,75,49,0.20);border-radius:8px;">
                    <span style="font-size:12px;color:#8A7E72;">Método de pago</span><br />
                    <span style="font-size:14px;font-weight:600;color:#1A1A1A;">${methodLabel}</span>
                  </td>
                  <td width="12"></td>
                  <td style="padding:14px 18px;background:#f6fdf7;border:1px solid rgba(45,122,58,0.20);border-radius:8px;">
                    <span style="font-size:12px;color:#8A7E72;">Estado</span><br />
                    <span style="font-size:14px;font-weight:600;color:#2D7A3A;">Confirmado</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Sandbox disclaimer -->
          <tr>
            <td style="padding:0 36px 32px;">
              <p style="margin:0;font-size:12px;color:#8A7E72;line-height:1.6;text-align:center;">
                Pago de prueba (Sandbox). No se realizó ningún cobro real.<br />
                Este correo es parte de un demo de portafolio.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:20px 36px;background:#F2EFE8;border-top:1px solid rgba(26,26,26,0.08);">
              <p style="margin:0;font-size:12px;color:#8A7E72;">
                PayKit · Demo de checkout con Stripe y PayPal
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

export const handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
  }

  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers, body: '' }
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) }
  }

  // Graceful no-op when API key isn't configured
  if (!process.env.RESEND_API_KEY) {
    return { statusCode: 200, headers, body: JSON.stringify({ ok: true, skipped: true }) }
  }

  let name, email, orderId, total, items, paymentMethod
  try {
    ;({ name, email, orderId, total, items = [], paymentMethod = 'card' } = JSON.parse(
      event.body || '{}'
    ))
  } catch {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid JSON' }) }
  }

  // Skip if no valid destination
  if (!email || !email.includes('@')) {
    return { statusCode: 200, headers, body: JSON.stringify({ ok: true, skipped: true }) }
  }

  try {
    const { Resend } = await import('resend')
    const resend = new Resend(process.env.RESEND_API_KEY)

    const from = process.env.FROM_EMAIL || 'PayKit <onboarding@resend.dev>'
    const html = buildHtml({ name, orderId, total, items, paymentMethod })

    const { error } = await resend.emails.send({
      from,
      to: email,
      subject: `Confirmación de pedido #${orderId} — PayKit`,
      html,
    })

    if (error) throw new Error(error.message)

    return { statusCode: 200, headers, body: JSON.stringify({ ok: true }) }
  } catch (err) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: err.message }) }
  }
}
