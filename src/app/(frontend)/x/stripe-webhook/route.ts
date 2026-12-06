import { NextResponse } from 'next/server'
import { db } from '@/lib/data'
import { fulfil, revoke, stripe } from '@/lib/commerce'

export async function POST(req: Request) {
  if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET) return NextResponse.json({ error: 'not configured' }, { status: 503 })
  const body = await req.text()
  let event
  try {
    event = stripe.webhooks.constructEvent(body, req.headers.get('stripe-signature') || '', process.env.STRIPE_WEBHOOK_SECRET)
  } catch {
    return NextResponse.json({ error: 'bad signature' }, { status: 400 })
  }
  if (event.type === 'checkout.session.completed') {
    const s = event.data.object
    if (s.payment_status === 'paid' && s.metadata?.orderId) await fulfil(await db(), s.metadata.orderId)
  }
  if (event.type === 'charge.refunded') {
    const c = event.data.object
    if (c.refunded) {
      // Only full refunds revoke access. Newer orders carry the id on the payment; older ones are found via their checkout session.
      let orderId: string | undefined = c.metadata?.orderId
      const pi = typeof c.payment_intent === 'string' ? c.payment_intent : c.payment_intent?.id
      if (!orderId && pi) {
        const list = await stripe.checkout.sessions.list({ payment_intent: pi, limit: 1 })
        orderId = list.data[0]?.metadata?.orderId
      }
      if (orderId) await revoke(await db(), orderId)
    }
  }
  return NextResponse.json({ received: true })
}
