import { NextRequest, NextResponse } from 'next/server'
import { createCheckoutSession } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const checkoutSchema = z.object({
  customerName: z.string().min(1),
  customerEmail: z.string().email(),
  cartItems: z.array(
    z.object({
      designId: z.string(),
      variantId: z.string(),
      quantity: z.number().min(1),
    })
  ),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { customerName, customerEmail, cartItems } = checkoutSchema.parse(body)

    if (cartItems.length === 0) {
      return NextResponse.json(
        { error: 'Cart is empty' },
        { status: 400 }
      )
    }

    // Fetch designs and variants
    const designs = await prisma.design.findMany({
      where: {
        id: { in: cartItems.map((item) => item.designId) },
      },
    })

    const variants = await prisma.productVariant.findMany({
      where: {
        id: { in: cartItems.map((item) => item.variantId) },
      },
    })

    // Calculate totals
    let subtotal = 0
    const lineItems = cartItems.map((item) => {
      const variant = variants.find((v) => v.id === item.variantId)
      if (!variant) {
        throw new Error(`Variant ${item.variantId} not found`)
      }

      const itemTotal = variant.price * item.quantity
      subtotal += itemTotal

      return {
        price_data: {
          currency: variant.currency.toLowerCase(),
          product_data: {
            name: `Custom Mug - ${variant.name}`,
            images: [
              designs.find((d) => d.id === item.designId)?.imageUrl || '',
            ],
          },
          unit_amount: Math.round(variant.price * 100), // Convert to cents
        },
        quantity: item.quantity,
      }
    })

    // Create order in database
    const order = await prisma.order.create({
      data: {
        customerName,
        customerEmail,
        subtotal,
        shipping: 0, // Will be updated after Stripe checkout
        total: subtotal,
        status: 'PENDING',
        paymentStatus: 'PENDING',
        // Shipping address will be collected by Stripe
        shippingAddress1: 'TBD',
        shippingCity: 'TBD',
        shippingZip: 'TBD',
        shippingCountry: 'TBD',
        items: {
          create: cartItems.map((item) => ({
            designId: item.designId,
            variantId: item.variantId,
            quantity: item.quantity,
            price: variants.find((v) => v.id === item.variantId)?.price || 0,
          })),
        },
      },
    })

    // Create Stripe checkout session
    const session = await createCheckoutSession({
      orderId: order.id,
      customerEmail,
      lineItems,
    })

    return NextResponse.json({
      success: true,
      sessionId: session.id,
      url: session.url,
    })
  } catch (error: any) {
    console.error('Checkout Error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: error.message || 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
