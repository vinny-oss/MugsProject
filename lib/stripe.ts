import Stripe from 'stripe'

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing STRIPE_SECRET_KEY environment variable')
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-11-20.acacia',
  typescript: true,
})

export async function createCheckoutSession({
  orderId,
  customerEmail,
  lineItems,
}: {
  orderId: string
  customerEmail: string
  lineItems: Stripe.Checkout.SessionCreateParams.LineItem[]
}) {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/order/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout?canceled=true`,
      customer_email: customerEmail,
      metadata: {
        orderId,
      },
      shipping_address_collection: {
        allowed_countries: ['US', 'CA', 'GB', 'AU'], // Add more as needed
      },
    })

    return session
  } catch (error: any) {
    console.error('Stripe Checkout Session Error:', error)
    throw new Error('Failed to create checkout session')
  }
}

export async function retrieveCheckoutSession(sessionId: string) {
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ['payment_intent', 'customer'],
    })
    return session
  } catch (error: any) {
    console.error('Stripe Retrieve Session Error:', error)
    throw new Error('Failed to retrieve checkout session')
  }
}

export async function constructWebhookEvent(
  payload: string | Buffer,
  signature: string
) {
  if (!process.env.STRIPE_WEBHOOK_SECRET) {
    throw new Error('Missing STRIPE_WEBHOOK_SECRET environment variable')
  }

  try {
    const event = stripe.webhooks.constructEvent(
      payload,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    )
    return event
  } catch (error: any) {
    console.error('Stripe Webhook Verification Error:', error)
    throw new Error('Webhook signature verification failed')
  }
}
