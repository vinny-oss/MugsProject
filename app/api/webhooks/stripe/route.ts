import { NextRequest, NextResponse } from 'next/server'
import { constructWebhookEvent } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'
import Stripe from 'stripe'

export async function POST(req: NextRequest) {
  try {
    const body = await req.text()
    const signature = req.headers.get('stripe-signature')

    if (!signature) {
      return NextResponse.json(
        { error: 'Missing stripe-signature header' },
        { status: 400 }
      )
    }

    const event = await constructWebhookEvent(body, signature)

    console.log('Stripe Webhook Event:', event.type)

    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutSessionCompleted(event.data.object as Stripe.Checkout.Session)
        break
      case 'payment_intent.succeeded':
        await handlePaymentIntentSucceeded(event.data.object as Stripe.PaymentIntent)
        break
      case 'payment_intent.payment_failed':
        await handlePaymentIntentFailed(event.data.object as Stripe.PaymentIntent)
        break
      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error: any) {
    console.error('Stripe Webhook Error:', error)
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 400 }
    )
  }
}

async function handleCheckoutSessionCompleted(session: Stripe.Checkout.Session) {
  const orderId = session.metadata?.orderId

  if (!orderId) {
    console.error('No orderId in session metadata')
    return
  }

  // Update order with shipping address from Stripe
  const shippingDetails = session.shipping_details

  if (shippingDetails) {
    await prisma.order.update({
      where: { id: orderId },
      data: {
        shippingAddress1: shippingDetails.address?.line1 || 'N/A',
        shippingAddress2: shippingDetails.address?.line2,
        shippingCity: shippingDetails.address?.city || 'N/A',
        shippingState: shippingDetails.address?.state,
        shippingZip: shippingDetails.address?.postal_code || 'N/A',
        shippingCountry: shippingDetails.address?.country || 'N/A',
        stripePaymentId: session.payment_intent as string,
      },
    })
  }

  console.log(`Order ${orderId} updated with shipping details`)
}

async function handlePaymentIntentSucceeded(paymentIntent: Stripe.PaymentIntent) {
  const order = await prisma.order.findFirst({
    where: { stripePaymentId: paymentIntent.id },
  })

  if (!order) {
    console.error(`Order not found for payment intent ${paymentIntent.id}`)
    return
  }

  await prisma.order.update({
    where: { id: order.id },
    data: {
      paymentStatus: 'PAID',
      status: 'PROCESSING',
    },
  })

  console.log(`Order ${order.id} marked as paid`)

  // TODO: Trigger Printful order creation here
  // You can call the Printful API to create the order automatically
}

async function handlePaymentIntentFailed(paymentIntent: Stripe.PaymentIntent) {
  const order = await prisma.order.findFirst({
    where: { stripePaymentId: paymentIntent.id },
  })

  if (!order) {
    console.error(`Order not found for payment intent ${paymentIntent.id}`)
    return
  }

  await prisma.order.update({
    where: { id: order.id },
    data: {
      paymentStatus: 'FAILED',
      status: 'FAILED',
    },
  })

  console.log(`Order ${order.id} payment failed`)
}
