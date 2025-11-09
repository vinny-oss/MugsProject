import { NextRequest, NextResponse } from 'next/server'
import { createOrder, confirmOrder, getOrder } from '@/lib/printful'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const createOrderSchema = z.object({
  orderId: z.string(),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { orderId } = createOrderSchema.parse(body)

    // Fetch order from database
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: {
          include: {
            design: true,
            variant: true,
          },
        },
      },
    })

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    // Prepare Printful order data
    const recipient = {
      name: order.customerName,
      address1: order.shippingAddress1,
      address2: order.shippingAddress2 || undefined,
      city: order.shippingCity,
      state_code: order.shippingState || undefined,
      country_code: order.shippingCountry,
      zip: order.shippingZip,
      email: order.customerEmail,
    }

    const items = order.items.map((item) => ({
      variantId: parseInt(item.variant.printfulId),
      quantity: item.quantity,
      files: [
        {
          url: item.design.printFileUrl || item.design.imageUrl,
        },
      ],
    }))

    // Create order in Printful
    const printfulOrder = await createOrder(recipient, items, order.id)

    // Update order with Printful ID
    await prisma.order.update({
      where: { id: orderId },
      data: {
        printfulOrderId: printfulOrder.id.toString(),
        status: 'PROCESSING',
      },
    })

    return NextResponse.json({
      success: true,
      printfulOrderId: printfulOrder.id,
    })
  } catch (error: any) {
    console.error('Create Order Error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: error.message || 'Failed to create order' },
      { status: 500 }
    )
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const printfulOrderId = searchParams.get('printfulOrderId')

    if (!printfulOrderId) {
      return NextResponse.json(
        { error: 'printfulOrderId is required' },
        { status: 400 }
      )
    }

    const order = await getOrder(printfulOrderId)

    return NextResponse.json({
      success: true,
      order,
    })
  } catch (error: any) {
    console.error('Get Order Error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to fetch order' },
      { status: 500 }
    )
  }
}
